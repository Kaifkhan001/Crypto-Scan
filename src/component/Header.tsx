import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import useApp from '../utils/UseApp';

interface HeaderProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const Header: React.FC<HeaderProps> = ({ activeTab, onTabChange }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { setCurrentChain, currentChain, setPublicKey } = useApp();

  const SwitchTab = (tab: string) => {
    switch(tab){
      case 'Solscan': setCurrentChain('SOL')
      setPublicKey('');
      break;
      case 'Ethscan' : setCurrentChain('ETH')
      setPublicKey('');
      break;
      case 'Btcscan' : setCurrentChain('BTC')
      setPublicKey('');
      break;
      case 'Polyscan' : setCurrentChain('POLY')
      setPublicKey('');
      break
      default : setCurrentChain('SOL')
      setPublicKey('');
      break;
    }
  }

  useEffect(() => {
   console.log("Current Chain:- ", currentChain);
  }, [currentChain]);
  
  

  const tabs = ['Solscan', 'Ethscan', 'Btcscan', 'Polyscan'];

  return (
    <header className="border-b border-gray-200 dark:border-gray-700 p-4 flex justify-between items-center ">
      <div className="flex items-center justify-between   w-full ">
        <h1 className="text-xl font-bold">Crypto Scanner</h1>
        <div className='flex gap-4 '>
            <nav className="hidden md:flex space-x-6 ">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => {
                onTabChange(tab)
                SwitchTab(tab);
              }}
              className={`py-2 cursor-pointer px-4 rounded-md transition-colors ${
                activeTab === tab
                  ? 'bg-blue-500 text-white'
                  : 'hover:bg-gray-100 dark:hover:bg-gray-800'
              }`}
            >
              {tab}
            </button>
          ))}
        </nav>
        
        {/* Mobile Menu Button */}
        <ThemeToggle /> 
        <button
          className="md:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="absolute top-16 left-0 w-full md:hidden  border-gray-500 border-2 bg-white text-black rounded-xl dark:border-gray-700 p-4 space-y-2  z-50 dark:bg-gray-800 dark:text-white">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => {
                onTabChange(tab);
                setIsMenuOpen(false);
                SwitchTab(tab);
              }}
              className={`w-full text-left py-2 px-4 rounded-md transition-colors ${
                activeTab === tab
                  ? 'bg-blue-500 text-white'
                  : 'hover:bg-gray-100 dark:hover:bg-gray-800'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      )}
    </header>
  );
};

export default Header;
