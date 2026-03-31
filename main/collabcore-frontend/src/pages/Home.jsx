import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Users,
  Search,
  MessageSquare,
  CheckCircle,
  Sparkles,
  TrendingUp,
  ArrowRight,
  Github,
  Zap,
  Shield
} from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.18,
    },
  },
};

const itemVariants = {
  hidden: { y: 24, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: 'spring',
      stiffness: 110,
      damping: 18,
    },
  },
};

const fadeInUp = {
  hidden: { opacity: 0, y: 48 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: 'easeOut',
    },
  },
};

const featureCards = [
  {
    icon: Search,
    title: 'Relevant Opportunities',
    description: 'Browse project openings, teammate matches, and collaboration spaces that align with your strengths.',
    accent: 'from-rose-100 to-orange-50',
    iconWrap: 'from-rose-300 to-orange-100',
  },
  {
    icon: MessageSquare,
    title: 'Shared Team Space',
    description: 'Keep conversations, updates, and progress in one organized place your whole group can follow.',
    accent: 'from-sky-100 to-cyan-50',
    iconWrap: 'from-sky-300 to-cyan-100',
  },
  {
    icon: Users,
    title: 'Meaningful Connections',
    description: 'Meet ambitious students, highlight your abilities, and grow a network built around real work.',
    accent: 'from-violet-100 to-fuchsia-50',
    iconWrap: 'from-violet-300 to-fuchsia-100',
  },
  {
    icon: Github,
    title: 'Build-Ready Setup',
    description: 'Bring together code, notes, files, and milestones so your project can move forward smoothly.',
    accent: 'from-orange-100 to-amber-50',
    iconWrap: 'from-orange-200 to-amber-100',
  },
  {
    icon: Zap,
    title: 'Fast, Clear Workflow',
    description: 'Move between discovery, planning, and teamwork without friction through a clean responsive interface.',
    accent: 'from-emerald-100 to-teal-50',
    iconWrap: 'from-emerald-200 to-teal-100',
  },
  {
    icon: Shield,
    title: 'Dependable Experience',
    description: 'Clear structure and reliable account flows help teams work together with confidence from the start.',
    accent: 'from-slate-100 to-sky-50',
    iconWrap: 'from-slate-200 to-sky-100',
  },
];

const steps = [
  {
    number: '01',
    title: 'Build your presence',
    description: 'Add your skills, interests, and goals so the right projects and people can find you.',
    accent: 'from-rose-300 to-orange-100',
  },
  {
    number: '02',
    title: 'Explore strong matches',
    description: 'Review project ideas and potential teammates based on what you want to contribute.',
    accent: 'from-sky-300 to-cyan-100',
  },
  {
    number: '03',
    title: 'Turn ideas into work',
    description: 'Collaborate through shared tasks, discussion, and project resources from kickoff to delivery.',
    accent: 'from-violet-300 to-fuchsia-100',
  },
];

const stats = [
  { icon: Users, count: '10K+', label: 'Active Students' },
  { icon: TrendingUp, count: '5K+', label: 'Projects' },
  { icon: MessageSquare, count: '50K+', label: 'Collaborations' },
  { icon: Sparkles, count: '98%', label: 'Positive Matches' },
];

const Home = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen">
      <section className="relative overflow-hidden px-4 pb-16 pt-12 md:px-6 md:pb-24 md:pt-20">
        <div className="absolute inset-0 -z-10">
          <div className="absolute left-[-5%] top-8 h-48 w-48 rounded-full bg-rose-200/60 blur-3xl md:h-72 md:w-72" />
          <div className="absolute right-[4%] top-20 h-52 w-52 rounded-full bg-sky-200/60 blur-3xl md:h-80 md:w-80" />
          <div className="absolute bottom-0 left-1/3 h-56 w-56 rounded-full bg-violet-200/50 blur-3xl md:h-72 md:w-72" />
        </div>

        <div className="container mx-auto max-w-6xl">
          <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <motion.div initial="hidden" animate="visible" variants={containerVariants}>
              <motion.div
                variants={itemVariants}
                className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/70 px-4 py-2 text-sm font-medium text-slate-600 shadow-lg shadow-rose-100/40 backdrop-blur"
              >
                <Sparkles className="h-4 w-4 text-amber-400" />
                SyncSphere for project-driven student collaboration
              </motion.div>

              <motion.h1
                variants={itemVariants}
                className="max-w-2xl text-5xl font-bold leading-tight text-slate-700 md:text-6xl"
              >
                Discover.
                <span className="gradient-text block">Team up.</span>
                Build something real.
              </motion.h1>

              <motion.p
                variants={itemVariants}
                className="mt-6 max-w-2xl text-lg leading-8 text-slate-500 md:text-xl"
              >
                SyncSphere gives students a simple way to find project partners,
                join exciting ideas, and manage collaboration in one polished workspace.
              </motion.p>

              <motion.div variants={itemVariants} className="mt-8 flex flex-col gap-4 sm:flex-row">
                {isAuthenticated ? (
                  <Link
                    to="/discovery"
                    className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-rose-300 via-orange-100 to-sky-200 px-8 py-4 font-semibold text-slate-700 shadow-xl shadow-rose-100/60 transition-all hover:-translate-y-1"
                  >
                    Open Workspace
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                ) : (
                  <>
                    <Link
                      to="/register"
                      className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-rose-300 via-orange-100 to-sky-200 px-8 py-4 font-semibold text-slate-700 shadow-xl shadow-rose-100/60 transition-all hover:-translate-y-1"
                    >
                      Start Exploring
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                    <Link
                      to="/login"
                      className="inline-flex items-center justify-center rounded-full border border-white/70 bg-white/80 px-8 py-4 font-semibold text-slate-600 shadow-lg shadow-sky-100/50 transition-all hover:-translate-y-1 hover:bg-white"
                    >
                      Sign In
                    </Link>
                  </>
                )}
              </motion.div>

              <motion.div
                variants={itemVariants}
                className="mt-8 flex flex-wrap items-center gap-5 text-sm font-medium text-slate-500"
              >
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-emerald-400" />
                  Always free to use
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-emerald-400" />
                  Simple setup flow
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-emerald-400" />
                  Unified collaboration tools
                </div>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="relative"
            >
              <div className="glass rounded-[2rem] p-5 md:p-7">
                <div className="mb-5 flex items-center justify-between rounded-2xl bg-white/70 px-4 py-3 shadow-sm">
                  <div>
                    <p className="text-sm font-medium text-slate-500">Workspace snapshot</p>
                    <h2 className="text-xl font-semibold text-slate-700">Your team activity, at a glance</h2>
                  </div>
                  <div className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-600">
                    Active
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {stats.map((stat, index) => (
                    <motion.div
                      key={stat.label}
                      variants={itemVariants}
                      initial="hidden"
                      animate="visible"
                      transition={{ delay: 0.12 * index }}
                      whileHover={{ y: -4, scale: 1.02 }}
                      className="rounded-3xl border border-white/70 bg-white/72 p-5 shadow-md shadow-rose-100/30"
                    >
                      <div className="mb-4 inline-flex rounded-2xl bg-gradient-to-br from-rose-200 via-orange-50 to-sky-100 p-3">
                        <stat.icon className="h-6 w-6 text-slate-700" />
                      </div>
                      <div className="text-3xl font-bold text-slate-700">{stat.count}</div>
                      <div className="mt-1 text-sm text-slate-500">{stat.label}</div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 md:px-6 md:py-20">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeInUp}
            className="mb-14 text-center"
          >
            <h2 className="text-4xl font-bold text-slate-700">Everything needed to move a student project forward</h2>
            <p className="mt-4 text-lg text-slate-500">
              A modern collaboration hub that keeps discovery, communication, and execution connected.
            </p>
          </motion.div>

          <motion.div
            className="grid gap-6 md:grid-cols-2 xl:grid-cols-3"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={containerVariants}
          >
            {featureCards.map((feature) => (
              <motion.div
                key={feature.title}
                variants={itemVariants}
                whileHover={{ y: -8 }}
                className={`rounded-[1.75rem] border border-white/70 bg-gradient-to-br ${feature.accent} p-7 shadow-lg shadow-rose-100/25`}
              >
                <div className={`mb-5 inline-flex rounded-2xl bg-gradient-to-br ${feature.iconWrap} p-3 shadow-sm`}>
                  <feature.icon className="h-6 w-6 text-slate-700" />
                </div>
                <h3 className="text-xl font-bold text-slate-700">{feature.title}</h3>
                <p className="mt-3 leading-7 text-slate-500">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="px-4 py-16 md:px-6 md:py-20">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeInUp}
            className="mb-14 text-center"
          >
            <h2 className="text-4xl font-bold text-slate-700">A simple journey from idea to collaboration</h2>
            <p className="mt-4 text-lg text-slate-500">
              From profile creation to active teamwork, the experience stays familiar, clear, and approachable.
            </p>
          </motion.div>

          <motion.div
            className="grid gap-6 md:grid-cols-3"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={containerVariants}
          >
            {steps.map((step) => (
              <motion.div
                key={step.number}
                variants={itemVariants}
                className="rounded-[1.75rem] border border-white/70 bg-white/78 p-7 text-center shadow-lg shadow-violet-100/30"
              >
                <div className={`mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br ${step.accent} text-lg font-bold text-slate-700 shadow-md`}>
                  {step.number}
                </div>
                <h3 className="text-xl font-bold text-slate-700">{step.title}</h3>
                <p className="mt-3 leading-7 text-slate-500">{step.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="px-4 pb-20 pt-8 md:px-6 md:pb-24">
        <div className="container mx-auto max-w-5xl">
          <motion.div
            className="overflow-hidden rounded-[2.25rem] border border-white/70 bg-gradient-to-r from-rose-100/90 via-white/85 to-sky-100/90 px-8 py-12 text-center shadow-[0_30px_70px_rgba(143,207,225,0.18)]"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            variants={fadeInUp}
          >
            <h2 className="text-4xl font-bold text-slate-700 md:text-5xl">Ready to begin your next project journey?</h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-500">
              Join SyncSphere to meet collaborators, discover opportunities, and turn ideas into progress with less friction.
            </p>

            {!isAuthenticated && (
              <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
                <Link
                  to="/register"
                  className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-rose-300 via-orange-100 to-sky-200 px-8 py-4 font-semibold text-slate-700 shadow-lg shadow-rose-100/50 transition-all hover:-translate-y-1"
                >
                  Join SyncSphere
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
                <Link
                  to="/login"
                  className="inline-flex items-center justify-center rounded-full border border-white/70 bg-white/85 px-8 py-4 font-semibold text-slate-600 shadow-lg transition-all hover:-translate-y-1"
                >
                  Sign In
                </Link>
              </div>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;

