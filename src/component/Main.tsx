import React, { useState } from 'react';
import { ThemeProvider } from './ThemeContext';
import Header from './Header';
import InputForm from './InputForm';
import Results from './Results';
import './../App.css'
// import useApp from '../utils/UseApp';
import getCryptoInfo from '../utils/getSolinfo';

const AppContent: React.FC = () => {
    // const { publicKey } = useApp();
  const [activeTab, setActiveTab] = useState('Solscan');
  const [isLoading, setIsLoading] = useState(false);

  const handleScan = async (publicKey: string, tab: string) => {
    setIsLoading(true);
    console.log("Clicked");
    setActiveTab(tab);
    console.log("Public key:- ", publicKey);
    const res = await getCryptoInfo({publicKey, method: "getBalance"});
    console.log("Some data:- ", res);
    await new Promise(resolve => setTimeout(resolve, 1000));
    // setResults({ publicKey, tab }); // Mock results
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen">
      <Header activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="flex-1 p-4">
        <InputForm onScan={handleScan} activeTab={activeTab} isLoading={isLoading} />
        <Results activeTab={activeTab}  />
      </main>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
};

export default App;
