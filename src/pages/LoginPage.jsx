import { Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../hooks/useAuth';
import LoginForm from '../components/auth/LoginForm';
import { fadeUp, staggerContainer } from '../animations/variants';

export default function LoginPage() {
  const { isAuthenticated } = useAuth();

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="min-h-screen flex items-center justify-center animated-gradient-bg p-4 overflow-hidden relative">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            y: [0, -20, 0],
            rotate: [0, 5, 0],
          }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-[10%] -left-[10%] w-96 h-96 bg-white/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            y: [0, 20, 0],
            rotate: [0, -5, 0],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute -bottom-[10%] -right-[10%] w-96 h-96 bg-primary-400/20 rounded-full blur-3xl"
        />
      </div>

      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="w-full max-w-md"
      >
        <motion.div variants={fadeUp} className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-white/10 backdrop-blur-md shadow-glass mb-4 border border-white/20">
            <span className="text-4xl font-black text-white">S</span>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Welcome to SevaDesk</h1>
          <p className="text-white/80">Manage your CSC operations effortlessly</p>
        </motion.div>

        <motion.div variants={fadeUp} className="glass-card rounded-2xl p-8 relative z-10">
          <LoginForm />
        </motion.div>

        <motion.p variants={fadeUp} className="text-center text-white/60 text-sm mt-8">
          &copy; {new Date().getFullYear()} SevaDesk. All rights reserved.
        </motion.p>
      </motion.div>
    </div>
  );
}
