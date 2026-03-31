import json
import os
from pathlib import Path

import firebase_admin
from firebase_admin import credentials, auth, firestore


BACKEND_DIR = Path(__file__).resolve().parent
DEFAULT_SERVICE_ACCOUNT = BACKEND_DIR / "serviceAccountKey.json"

# Set environment variables to disable noisy local gRPC warnings.
os.environ["GOOGLE_CLOUD_DISABLE_GRPC_FOR_GAE"] = "true"
os.environ["GRPC_VERBOSITY"] = "ERROR"
os.environ["GOOGLE_CLOUD_DISABLE_ALTS"] = "true"


def _resolve_service_account_path() -> Path:
    """Resolve the Firebase service account key path for local or prod use."""
    if os.getenv("INSTANCE") == "PROD":
        return Path("/etc/secrets/serviceAccountKey.json")

    configured_path = os.getenv("FIREBASE_SERVICE_ACCOUNT_PATH")
    if configured_path:
        return Path(configured_path).expanduser().resolve()

    return DEFAULT_SERVICE_ACCOUNT


def _load_firebase_credentials() -> credentials.Certificate:
    service_account_path = _resolve_service_account_path()
    os.environ["GOOGLE_APPLICATION_CREDENTIALS"] = str(service_account_path)

    if not service_account_path.exists():
        raise RuntimeError(
            "Firebase service account key not found. Download the Admin SDK JSON from "
            "Firebase Console > Project settings > Service accounts, save it as "
            f"'{service_account_path.name}', and place it in '{service_account_path.parent}'."
        )

    try:
        with service_account_path.open("r", encoding="utf-8") as key_file:
            service_account_data = json.load(key_file)
    except json.JSONDecodeError as exc:
        raise RuntimeError(
            f"Firebase service account file '{service_account_path}' is not valid JSON."
        ) from exc

    private_key = service_account_data.get("private_key", "")
    if "REPLACE_WITH_YOUR_FIREBASE_PRIVATE_KEY" in private_key:
        raise RuntimeError(
            "Firebase service account key is still using placeholder values. Replace "
            "'backend/serviceAccountKey.json' with the real JSON file downloaded from Firebase."
        )

    try:
        return credentials.Certificate(service_account_data)
    except Exception as exc:
        raise RuntimeError(
            "Failed to initialize Firebase credentials. Make sure 'serviceAccountKey.json' "
            "is the original Admin SDK JSON downloaded from Firebase and was not edited manually."
        ) from exc


if not firebase_admin._apps:
    cred = _load_firebase_credentials()
    firebase_admin.initialize_app(cred)
    print("Firebase setup completed")

db = firestore.client()

# Collections
USERS_COLLECTION = "users"
PROJECTS_COLLECTION = "projects"
APPLICATIONS_COLLECTION = "applications"
SKILLS_COLLECTION = "skills"
UNIVERSITIES_COLLECTION = "universities"
CATEGORIES_COLLECTION = "categories"
MESSAGES_COLLECTION = "messages"
TASKS_COLLECTION = "tasks"
MEETINGS_COLLECTION = "meetings"
REPOSITORIES_COLLECTION = "repositories"
DOCUMENTS_COLLECTION = "documents"
FOLDERS_COLLECTION = "folders"
DOCUMENT_VERSIONS_COLLECTION = "document_versions"

# Legacy support (for backward compatibility)
POSTS_COLLECTION = "projects"  # Alias for old code
