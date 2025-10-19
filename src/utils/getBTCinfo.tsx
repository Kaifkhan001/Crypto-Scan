import axios from "axios";

export  default async function getBTCinfo(publicKey: string){
   try {
    const res = await axios.get(`https://blockchain.info/q/addressbalance/${publicKey}`);

    console.log("Result:- ", res.data);
    const val = Number(res.data)/1e8;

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