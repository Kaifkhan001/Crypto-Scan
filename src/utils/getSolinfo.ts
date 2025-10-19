import axios from "axios";

export  default async function getSolinfo({ publicKey, method } : { publicKey: string, method:string}){
   try {
    const res = await axios.post("https://solana-mainnet.g.alchemy.com/v2/kF1lRX4LoF-R2-HiGDWtm", {
        "jsonrpc": "2.0",
        "id": 1,
        "method": method,
        "params": [publicKey]
    });

    console.log("Result:- ", res.data);

    return {
        balance: res.data.result.value/1e9,
        slot : res.data.result.context.slot,
        chain: "SOl",
        owner: "System Program",
        programs: 69
    }
   } catch (error) {
    console.log("Something went wrong while fetching the details", error);
    return { message: "Something went wrong",
        success: false,
        status: 406
    }
   }
}