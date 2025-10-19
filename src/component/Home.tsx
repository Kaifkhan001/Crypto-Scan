import React, { useState } from 'react';
import { Menu, X, Search, Wallet, ArrowRight } from 'lucide-react'; // Icons from lucide-react

const Home = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [publicKey, setPublicKey] = useState('');
  const [scanResults, setScanResults] = useState(null); // Placeholder for scan data

  const navRoutes = [
    { name: 'Crypto-Scan', href: '#', active: true },
    { name: 'Solscan', href: 'https://solscan.io', external: true },
    { name: 'Etherscan', href: 'https://etherscan.io', external: true },
    { name: 'BTC-Scan', href: 'https://blockchain.com/explorer', external: true },
    { name: 'Polygonscan', href: 'https://polygonscan.com', external: true },
  ];

  const handleScan = (e) => {
    e.preventDefault();
    if (publicKey) {
      // Simulate scan (replace with actual API call)
      setScanResults({
        balance: '0.019420',
        owner: 'Owner Info',
        program: { name: 'State', value: '123' },
        transactions: [
          {
            hash: 'MNHA-MNHA',
            time: '3 days ago',
            from: 'Alpha',
            to: 'Beta',
            amount: '0.001 SOL',
          },
          {
            hash: 'ZABC-ZABC',
            time: '7 days ago',
            from: 'Gamma',
            to: 'Delta',
            amount: '0.0003 SOL',
          },
        ],
      });
    }
  };

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f0f23] via-[#1a0d2e] to-[#0f0f23] text-[#e0e0e0] font-sans">
      {/* Navbar */}
      <nav className="bg-[#1a0d2e]/80 backdrop-blur-sm border-b border-[#7b2cbf]/30 px-4 py-3">
        <div className="flex justify-between items-center max-w-7xl mx-auto">
          <div className="text-xl font-bold text-[#7b2cbf]">Crypto-Scan</div>
          
          {/* Desktop Navbar */}
          <ul className="hidden md:flex space-x-6">
            {navRoutes.map((route) => (
              <li key={route.name}>
                <a
                  href={route.href}
                  target={route.external ? '_blank' : '_self'}
                  className={`hover:text-[#7b2cbf] transition-colors duration-200 ${
                    route.active ? 'text-[#7b2cbf]' : 'text-[#e0e0e0]'
                  }`}
                  rel={route.external ? 'noopener noreferrer' : ''}
                >
                  {route.name}
                </a>
              </li>
            ))}
          </ul>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden text-[#e0e0e0] hover:text-[#7b2cbf] transition-colors"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className={`md:hidden absolute top-16 right-4 w-48 bg-[#1a0d2e] border border-[#7b2cbf]/30 rounded-lg shadow-lg z-[100%] transition-transform duration-300 transform  ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
            <ul className="py-2 z-50 absolute">
              {navRoutes.map((route) => (
                <li key={route.name} className="px-4 py-2">
                  <a
                    href={route.href}
                    target={route.external ? '_blank' : '_self'}
                    className="block hover:text-[#7b2cbf] transition-colors text-[#e0e0e0]"
                    rel={route.external ? 'noopener noreferrer' : ''}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {route.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Input Form */}
        <form onSubmit={handleScan} className="bg-[#1a0d2e]/50 border border-[#7b2cbf]/30 rounded-lg p-6 mb-8 backdrop-blur-sm">
          <div className="flex flex-col sm:flex-row gap-4 mb-4">
            <input
              type="text"
              placeholder="Enter your public key"
              value={publicKey}
              onChange={(e) => setPublicKey(e.target.value)}
              className="flex-1 bg-[#0f0f23]/70 border border-[#7b2cbf]/50 rounded px-3 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-[#7b2cbf]"
            />
            <button
              type="submit"
              className="bg-[#7b2cbf] hover:bg-[#7b2cbf]/80 text-white px-6 py-2 rounded flex items-center gap-2 transition-colors duration-200"
            >
              <Search size={16} />
              Scan
            </button>
          </div>
        </form>

        {/* Scan Results */}
        {scanResults && (
          <>
            {/* Balance and Info Section */}
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="bg-[#1a0d2e]/50 border border-[#7b2cbf]/30 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Wallet size={20} className="text-[#7b2cbf]" />
                  <h3 className="font-semibold">Sol Balance</h3>
                </div>
                <p className="text-2xl font-bold text-white">{scanResults.balance} SOL</p>
              </div>
              <div className="md:col-span-2 bg-[#1a0d2e]/50 border border-[#7b2cbf]/30 rounded-lg p-4">
                <h3 className="font-semibold mb-2">{scanResults.owner}</h3>
                <p className="text-sm text-gray-400">Program Info: {scanResults.program.name}: {scanResults.program.value}</p>
              </div>
            </div>

            {/* Transactions Table */}
            <div className="bg-[#1a0d2e]/50 border border-[#7b2cbf]/30 rounded-lg p-4">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                Recent Transactions
              </h3>
              <div className="space-y-3">
                {scanResults.transactions.map((tx, index) => (
                  <div key={index} className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 p-3 bg-[#0f0f23]/50 rounded">
                    <div className="flex-1">
                      <p className="font-mono text-sm text-gray-300">{tx.hash}</p>
                      <p className="text-xs text-gray-500">{tx.time}</p>
                    </div>
                    <div className="flex items-center gap-2 text-right">
                      <span className="text-sm">{tx.from}</span>
                      <ArrowRight size={14} className="text-[#7b2cbf]" />
                      <span className="text-sm">{tx.to}</span>
                    </div>
                    <p className="font-bold text-white">{tx.amount}</p>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
};

export default Home;
