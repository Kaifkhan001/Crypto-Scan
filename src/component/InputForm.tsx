import React from 'react';
import { Search } from 'lucide-react';
import { motion } from 'framer-motion';
import getSolinfo from '../utils/getSolinfo';
import useApp from '../utils/UseApp';
import { toast } from 'sonner';
import IsValidSolId from '../utils/IsValidSol';
import getEthInfo from '../utils/getEthInfo';
import getBTCinfo from '../utils/getBTCinfo';
import getPolyInfo from '../utils/getPolyinfo';

interface InputFormProps {
  onScan: (publicKey: string, activeTab: string) => void;
  activeTab: string;
  isLoading: boolean;
}

const InputForm: React.FC<InputFormProps> = ({ activeTab, isLoading }) => {
  const { publicKey, setPublicKey, setValue, currentChain, setIsLoading } = useApp();

  const handleSubmit = async (e: React.FormEvent) => {

    e.preventDefault();
    if(!publicKey?.trim()){
      toast.error("Invalid Credentials");
      return;      
    }
    setIsLoading(true);
    try {
       if(currentChain == 'ETH'){
      if(!/^0x[a-fA-F0-9]{40}$/.test(publicKey)){
        toast.error("Invalid Credentials Format");
        return;
      }
      const res = await getEthInfo({publicKey, method: "eth_getBalance"});
      const val = Number(res.balance).toFixed(4);
      setValue(val ?? '0')
    }else if(currentChain == 'SOL'){
      if(!IsValidSolId(publicKey)){
        toast.error("Invalid credentials");
        return;
      }
      const res = await getSolinfo({publicKey, method: "getBalance"});
      const val = Number(res.balance).toFixed(4);
      setValue(val ?? '0')
    }else if(currentChain == 'BTC'){
     if (!/^(1|3|bc1)[a-zA-Z0-9]{25,62}$/.test(publicKey)) {
      toast.error("Invalid Bitcoin address format");
      return;
      }

      const res = await getBTCinfo(publicKey);
      const val = Number(res.balance).toFixed(4);
      setValue(val ?? '0')
    }else if(currentChain == 'POLY'){
      if(!/^0x[a-fA-F0-9]{40}$/.test(publicKey)){
        toast.error("Invalid Polygon address format");
        return;
      } 
      const res = await getPolyInfo({publicKey, method: "eth_getBalance"});
      const val = Number(res.balance).toFixed(4);
      setValue(val ?? '0')

    }
    
    
    } catch (error) {
      console.log("Error :- ", error);
      toast.error("Something went wrong, try again!");
      return;
    }finally{
      setIsLoading(false);
    }
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      className="max-w-md mx-auto p-6 bg-white/10 backdrop-blur rounded-lg border border-gray-200 dark:border-gray-700"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex space-x-2">
        <input
          type="text"
          placeholder={`Enter your ${activeTab} public key`}
          value={publicKey ?? ''}
          onChange={(e) => setPublicKey(e.target.value)}
          className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500"
          disabled={isLoading}
        />
        <button
          type="submit"
          disabled={isLoading || !publicKey?.trim()}
          className="p-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 disabled:opacity-50 flex items-center cursor-pointer"
        >
          <Search size={20} />
          <span className="sr-only">Scan</span>
        </button>
      </div>
    </motion.form>
  );
};

export default InputForm;
