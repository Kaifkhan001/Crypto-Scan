export default function IsValidSolId(publicKey: string){
    if(publicKey.length === 44 && /^[1-9A-HJ-NP-Za-km-z]+$/.test(publicKey)){
        return true
    }
    return false
}