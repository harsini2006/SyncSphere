from fastapi import FastAPI, HTTPException, Depends, Header, Request
from fastapi.middleware.cors import CORSMiddleware
from typing import Optional
from datetime import datetime
from firebase_admin import auth, firestore
from firebase_config import db, USERS_COLLECTION, POSTS_COLLECTION

app = FastAPI(title="CollabCore API")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Change to your frontend URL in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ============ AUTH MIDDLEWARE ============

async def verify_token(authorization: str = Header(None)) -> dict:
    """Verify Firebase ID token from Authorization header"""
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Missing or invalid authorization header")
    
    token = authorization.split("Bearer ")[1]
    try:
        decoded_token = auth.verify_id_token(token)
        return decoded_token
    except Exception as e:
        raise HTTPException(status_code=401, detail=f"Invalid token: {str(e)}")

# ============ AUTH ENDPOINTS ============

@app.post("/api/auth/signup")
async def signup(request: Request):
    """Create a new user account"""
    try:
        data = await request.json()
        
        # Basic validation
        if not data.get("email") or not data.get("password"):
            raise HTTPException(status_code=400, detail="Email and password are required")
        
        # Validate role
        role = data.get("role", "student")  # Default to student
        valid_roles = ["student", "project_leader", "both"]
        if role.lower() not in valid_roles:
            raise HTTPException(
                status_code=400, 
                detail=f"Role must be one of: {', '.join(valid_roles)}"
            )
        
        # Create user in Firebase Auth
        user = auth.create_user(
            email=data["email"],
            password=data["password"]
        )
        
        # Create user profile in Firestore
        user_data = {
            "uid": user.uid,
            "email": data["email"],
            "full_name": data.get("full_name", ""),
            "university": data.get("university", ""),
            "skills": data.get("skills", []),
            "bio": data.get("bio", ""),
            "role": role.lower(),  # student, project_leader, or both
            "created_at": datetime.utcnow().isoformat()
        }
        
        db.collection(USERS_COLLECTION).document(user.uid).set(user_data)
        
        return {
            "success": True,
            "message": "User created successfully",
            "user": {
                "uid": user.uid,
                "email": user.email,
                "role": role.lower()
            }
        }
    
    except auth.EmailAlreadyExistsError:
        raise HTTPException(status_code=400, detail="Email already exists")
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.post("/api/auth/login")
async def login(request: Request):
    """Login endpoint - returns user info (client gets token from Firebase SDK)"""
    try:
        data = await request.json()
        
        if not data.get("email"):
            raise HTTPException(status_code=400, detail="Email is required")
        
        # Get user by email
        user = auth.get_user_by_email(data["email"])
        
        # Get user profile from Firestore
        user_doc = db.collection(USERS_COLLECTION).document(user.uid).get()
        
        if not user_doc.exists:
            raise HTTPException(status_code=404, detail="User profile not found")
        
        return {
            "success": True,
            "message": "Login successful",
            "user": user_doc.to_dict()
        }
    
    except auth.UserNotFoundError:
        raise HTTPException(status_code=404, detail="User not found")
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.post("/api/auth/test-token")
async def get_test_token(request: Request):
    """DEVELOPMENT ONLY: Generate a custom token for testing"""
    try:
        data = await request.json()
        
        if not data.get("email"):
            raise HTTPException(status_code=400, detail="Email is required")
        
        # Get user by email
        user = auth.get_user_by_email(data["email"])
        
        # Create a custom token (for testing)
        custom_token = auth.create_custom_token(user.uid)
        
        return {
            "success": True,
            "message": "Test token generated (use this for development only)",
            "custom_token": custom_token.decode('utf-8'),
            "uid": user.uid,
            "note": "In production, get idToken from Firebase SDK on frontend"
        }
    
    except auth.UserNotFoundError:
        raise HTTPException(status_code=404, detail="User not found")
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.get("/api/auth/me")
async def get_current_user(token_data: dict = Depends(verify_token)):
    """Get current authenticated user's profile"""
    try:
        uid = token_data["uid"]
        user_doc = db.collection(USERS_COLLECTION).document(uid).get()
        
        if not user_doc.exists:
            raise HTTPException(status_code=404, detail="User profile not found")
        
        return {
            "success": True,
            "user": user_doc.to_dict()
        }
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

# ============ POSTS ENDPOINTS ============

@app.post("/api/posts")
async def create_post(
    request: Request,
    token_data: dict = Depends(verify_token)
):
    """Create a new project post (requires authentication)"""
    try:
        data = await request.json()
        uid = token_data["uid"]
        
        # Basic validation
        if not data.get("title") or not data.get("description"):
            raise HTTPException(status_code=400, detail="Title and description are required")
        
        post_data = {
            "title": data["title"],
            "description": data["description"],
            "required_skills": data.get("required_skills", []),
            "category": data.get("category", "Other"),
            "status": "open",
            "author_id": uid,
            "team_size": data.get("team_size", 5),
            "current_team_size": 1,
            "created_at": firestore.SERVER_TIMESTAMP,
            "updated_at": firestore.SERVER_TIMESTAMP
        }
        
        # Add post to Firestore
        post_ref = db.collection(POSTS_COLLECTION).add(post_data)
        post_id = post_ref[1].id
        
        return {
            "success": True,
            "message": "Post created successfully",
            "post_id": post_id
        }
    
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.get("/api/posts")
async def get_posts(
    status: Optional[str] = None,
    category: Optional[str] = None,
    limit: int = 20
):
    """Get all posts with optional filters"""
    try:
        query = db.collection(POSTS_COLLECTION)
        
        # Apply filters
        if status:
            query = query.where("status", "==", status)
        if category:
            query = query.where("category", "==", category)
        
        # Order by most recent
        query = query.order_by("created_at", direction=firestore.Query.DESCENDING)
        query = query.limit(limit)
        
        # Execute query
        posts = []
        for doc in query.stream():
            post_data = doc.to_dict()
            post_data["id"] = doc.id
            posts.append(post_data)
        
        return {
            "success": True,
            "posts": posts,
            "count": len(posts)
        }
    
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.get("/api/posts/{post_id}")
async def get_post(post_id: str):
    """Get a single post by ID"""
    try:
        post_doc = db.collection(POSTS_COLLECTION).document(post_id).get()
        
        if not post_doc.exists:
            raise HTTPException(status_code=404, detail="Post not found")
        
        post_data = post_doc.to_dict()
        post_data["id"] = post_doc.id
        
        return {
            "success": True,
            "post": post_data
        }
    
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.get("/api/posts/user/{user_id}")
async def get_user_posts(user_id: str):
    """Get all posts by a specific user"""
    try:
        query = db.collection(POSTS_COLLECTION) \
            .where("author_id", "==", user_id) \
            .order_by("created_at", direction=firestore.Query.DESCENDING)
        
        posts = []
        for doc in query.stream():
            post_data = doc.to_dict()
            post_data["id"] = doc.id
            posts.append(post_data)
        
        return {
            "success": True,
            "posts": posts,
            "count": len(posts)
        }
    
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

# ============ HEALTH CHECK ============

@app.get("/")
async def root():
    return {
        "message": "CollabCore API is running!",
        "version": "1.0.0",
        "endpoints": {
            "auth": "/api/auth/*",
            "posts": "/api/posts/*"
        }
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)