import React from 'react';
import { motion } from 'framer-motion';
import { Clock, ArrowRight } from 'lucide-react';

const TransactionsTable: React.FC = () => {
  // Mock transactions from image
  const transactions = [
    { hash: 'MNHA...', time: '3 days ago', type: 'Transfer', amount: '0.01 SOL' },
    { hash: 'ZJOK...', time: '7 days ago', type: 'Swap', amount: '0.02 SOL' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.6, duration: 0.3 }}
      className="p-4 bg-white/10 backdrop-blur rounded-lg border border-gray-200 dark:border-gray-700 overflow-x-auto"
    >
      <h3 className="flex items-center space-x-2 mb-4">
        <Clock size={20} className="text-blue-500" />
        <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Recent Transactions</span>
      </h3>
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b  border-gray-300 dark:border-gray-600">
            <th>Hash</th>
            <th>Time</th>
            <th>Type</th>
            <th>Amount</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((tx, index) => (
            <tr key={index} className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800">
              <td className="py-2">{tx.hash}</td>
              <td>{tx.time}</td>
              <td>{tx.type}</td>
              <td className="flex items-center space-x-1">
                <span>{tx.amount}</span>
                <ArrowRight size={16} className="text-blue-500" />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </motion.div>
  );
};

export default TransactionsTable;
