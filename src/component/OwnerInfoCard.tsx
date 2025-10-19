import React from 'react';
import { motion } from 'framer-motion';
import { User } from 'lucide-react';

interface OwnerInfoCardProps {
  owner: string;
  programs: number;
}

const OwnerInfoCard: React.FC<OwnerInfoCardProps> = ({ owner, programs }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.4, duration: 0.3 }}
      className="p-4 bg-white/10 backdrop-blur rounded-lg border border-gray-200 dark:border-gray-700"
    >
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Owner Info</h3>
          <p className="text-lg font-semibold text-blue-800">System Program</p>
          <p className="text-sm">{owner}</p>
        </div>
        <div className="flex items-center space-x-2">
          <User size={20} className="text-blue-500" />
          <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-xs">
            {programs} Programs
          </span>
        </div>
      </div>
    </motion.div>
  );
};

export default OwnerInfoCard;
