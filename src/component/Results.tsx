import React from 'react';
import { motion } from 'framer-motion';
import BalanceCard from './BalanceCard';
import OwnerInfoCard from './OwnerInfoCard';
import ProgramsCard from './ProgramsCard';
import TransactionsTable from './TransactionsTable';
import useApp from '../utils/UseApp';

interface ResultsProps {
  activeTab: string;
}




// Mock data based on activeTab and image (adapt for real API)
// const getMockData = (activeTab: string) => ({
//   balance: activeTab === 'Solscan' ? '0.819420 SOL' : '1.234 ETH', // Example from image
//   chain: activeTab === 'Solscan' ? 'SOL' : 'ETH',
//   owner: 'State: Active | Owner: 9H4...',
//   programs: 6,
// });

const Results: React.FC<ResultsProps> = ({ activeTab }) => {
  const { isLoading } = useApp();
  if (isLoading) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex justify-center items-center h-64"
      >
        <div className="text-lg">Loading...</div>
      </motion.div>
    );
  }

  // const data = getCryptoInfo(activeTab);
  const data = {
    balance: "12.33",
    chain: "SOl",
    owner: "Kaif Khan",
    programs: 234
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-6 max-w-6xl mx-auto">
        {/* {activeTab} */}
      <BalanceCard balance={data.balance} chain={data.chain} />
      <OwnerInfoCard owner={data.owner} programs={data.programs} />
      <div className="md:col-span-2 lg:col-span-4">
        {activeTab}
        <ProgramsCard />
      </div>
      <div className="md:col-span-2 lg:col-span-4">
        <TransactionsTable />
      </div>
    </div>
  );
};

export default Results;
