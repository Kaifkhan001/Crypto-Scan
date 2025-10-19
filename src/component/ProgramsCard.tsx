import React from 'react';
import { motion } from 'framer-motion';
import { Code } from 'lucide-react';

const ProgramsCard: React.FC = () => {
  // Mock programs data from image
  const programs = [
    { id: 'Program1', fundedBy: 'Alpha', sol: '0.1 SOL' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.5, duration: 0.3 }}
      className="p-4 bg-white/10 backdrop-blur rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden"
    >
      <h3 className="flex items-center space-x-2 mb-4">
        <Code size={20} className="text-blue-500" />
        <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Programs</span>
      </h3>
      <div className="space-y-2">
        {programs.map((program) => (
          <div key={program.id} className="flex justify-between text-sm">
            <span>{program.id}</span>
            <span className="text-right">Funded by: {program.fundedBy}</span>
            <span className="text-blue-500">{program.sol}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default ProgramsCard;
