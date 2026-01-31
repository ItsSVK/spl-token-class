import { Keypair, Connection, LAMPORTS_PER_SOL, PublicKey } from "@solana/web3.js";
import type { Commitment } from "@solana/web3.js";
import { createMint, getOrCreateAssociatedTokenAccount, mintTo } from '@solana/spl-token';
import wallet from "./id.json"

// Import our keypair from the wallet file
const keypair = Keypair.fromSecretKey(new Uint8Array(wallet));

//Create a Solana devnet connection
const commitment: Commitment = "confirmed";
const connection = new Connection("https://api.devnet.solana.com", commitment);


async function checkAndAirdrop() {

    console.log("Account Address: ", keypair.publicKey.toBase58());
    const lamports = await connection.getBalance(keypair.publicKey);
    const sol = lamports / LAMPORTS_PER_SOL;

    console.log("SOL balance:", sol);

    if (sol < 0.5) {
        console.log("Insufficient SOL balance, requesting 1 SOL...");
        const txHash = await connection.requestAirdrop(keypair.publicKey, LAMPORTS_PER_SOL);
        const latestBlockhash = await connection.getLatestBlockhash("confirmed");
        await connection.confirmTransaction({
            signature: txHash,
            ...latestBlockhash,
        });
        console.log("Checking Balanace Again....");
        await checkAndAirdrop();
    }
}


(async () => {
    try {
        // Start here
        await checkAndAirdrop();

        // const mint = await createMint(
        //     connection,
        //     keypair,
        //     keypair.publicKey,
        //     keypair.publicKey,
        //     6
        // )

        // console.log(`Mint: ${mint.toBase58()}`);

        const mint = new PublicKey("AGgPwjUZN7CLjLXdY1TrPU1rtZhC3v79Lw3u9je43M3j");

        // Create an ATA for the mint
        const ata = await getOrCreateAssociatedTokenAccount(
            connection, // connection
            keypair, // payer
            mint, // mint pubkey
            keypair.publicKey // owner pubkey
        );

        console.log(`ATA: ${ata.address.toBase58()}`);

        let tx = await mintTo(
            connection,
            keypair,
            mint,
            ata.address,
            keypair.publicKey,
            1e6,
        );

        console.log(`Minted 1 SOL to (Myself) ${ata.address.toBase58()}`);


        const friendPublicKey = "86sBM1C1z6EKZsj5LT2bKvYig43NtJ8U1RBRVLcdDExL";
        const friendATA = await getOrCreateAssociatedTokenAccount(
            connection,
            keypair,
            mint,
            new PublicKey(friendPublicKey)
        );

        console.log(`Friend's ATA: ${friendATA.address.toBase58()}`);

        let tx2 = await mintTo(
            connection,
            keypair,
            mint,
            friendATA.address,
            keypair.publicKey,
            1e6,
        );

        console.log(`Minted 1 SOL to (Friend) ${friendATA.address.toBase58()} and transaction hash: ${tx2}`);

    } catch(error) {
        console.log(`Oops, something went wrong: ${error}`)
    }
})()

// Account Address:  8F6FzNGNdG3DxK89v2Eo9ofvXq6P89ioGt5XnpMQ7iZT
// SOL balance: 2.47930924
// Mint: AGgPwjUZN7CLjLXdY1TrPU1rtZhC3v79Lw3u9je43M3j
// ATA: 8tmGNoVTuTMdfKwFEaEb7zXujoKV9BdMMocTamPNc62v
// Minted 1 SOL to (Myself) 8tmGNoVTuTMdfKwFEaEb7zXujoKV9BdMMocTamPNc62v
// Friend's ATA: GJJEDLoxczmDqn9CRJQaW9pBbL8QezPPjAfuWHQ4tKJy
// Minted 1 SOL to (Friend) GJJEDLoxczmDqn9CRJQaW9pBbL8QezPPjAfuWHQ4tKJy and transaction hash: 2DW4c2eNFCDcUvNTk7JHK1Fsb16S8Bq4VB7aAiXHyCQTfaeHskr5YCZzYu8txpBfh7Y3hk6NJPmCqipYgWSjvBL8

// Token transfer transaction: 
// https://explorer.solana.com/tx/2DW4c2eNFCDcUvNTk7JHK1Fsb16S8Bq4VB7aAiXHyCQTfaeHskr5YCZzYu8txpBfh7Y3hk6NJPmCqipYgWSjvBL8?cluster=devnet
