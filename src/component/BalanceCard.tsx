import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { DollarSign } from 'lucide-react';
import useApp from '../utils/UseApp';

interface BalanceCardProps {
  balance: string;
  chain: string;
}

const BalanceCard: React.FC<BalanceCardProps> = ({ balance, chain }) => {
  const { value, currentChain } = useApp();
  const [val, setVal] = useState(value);
  useEffect(() => {
    setVal(value);
    console.log("Val in balance:- ", value);
  }, [value]);
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.3, duration: 0.3 }}
      className="p-4 bg-white/10 backdrop-blur rounded-lg border border-gray-200 dark:border-gray-700"
    >
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Balance</h3>
          <p className="text-2xl font-bold">{val} {currentChain}</p>
        </div>
        <DollarSign size={24} className="text-blue-500" />
      </div>
    </motion.div>
  );
};

export default BalanceCard;
