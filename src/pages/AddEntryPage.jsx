import { motion } from 'framer-motion';
import { fadeUp, staggerContainer } from '../animations/variants';
import CustomerForm from '../components/forms/CustomerForm';

export default function AddEntryPage() {
  return (
    <motion.div
      variants={staggerContainer}
      initial="initial"
      animate="animate"
      className="max-w-4xl mx-auto space-y-6"
    >
      <motion.div variants={fadeUp} className="mb-8">
        <h2 className="section-title">Add New Entry</h2>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
          Create a new customer record for Aadhaar, PAN, or other services.
        </p>
      </motion.div>

      <motion.div variants={fadeUp}>
        <CustomerForm />
      </motion.div>
    </motion.div>
  );
}
