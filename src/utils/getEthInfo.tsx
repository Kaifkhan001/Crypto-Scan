import axios from "axios";

export  default async function getEthInfo({ publicKey, method } : { publicKey: string, method:string}){
   try {
    const res = await axios.post("https://eth-mainnet.g.alchemy.com/v2/CW1mvn98bW8dXUU0IQy5_", {
        "jsonrpc": "2.0",
        "id": 1,
        "method": method,
        "params": [publicKey, "latest"]
    });

    console.log("Result:- ", res.data);
    const val = Number(res.data.result)/1e18;

    return {
        balance: val
    }
   } catch (error) {
    console.log("Something went wrong while fetching the details", error);
    return { message: "Something went wrong",
        success: false,
        status: 406
    }
   }
}