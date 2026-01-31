import wallet from "./id.json"
import { createUmi } from "@metaplex-foundation/umi-bundle-defaults"
import { 
    createMetadataAccountV3, 
    findMetadataPda,
} from "@metaplex-foundation/mpl-token-metadata";
import type {
    CreateMetadataAccountV3InstructionAccounts, 
    CreateMetadataAccountV3InstructionArgs,
    DataV2Args
} from "@metaplex-foundation/mpl-token-metadata";
import { createSignerFromKeypair, signerIdentity, publicKey, none } from "@metaplex-foundation/umi";
import bs58 from "bs58";

// Define our Mint address
const mint = publicKey("AGgPwjUZN7CLjLXdY1TrPU1rtZhC3v79Lw3u9je43M3j")

// Create a UMI connection
const umi = createUmi('https://api.devnet.solana.com');
const keypair = umi.eddsa.createKeypairFromSecretKey(new Uint8Array(wallet));
const signer = createSignerFromKeypair(umi, keypair);
umi.use(signerIdentity(signer));

(async () => {
    try {
        // Start here
        let accounts: CreateMetadataAccountV3InstructionAccounts = {
            mint,
            metadata: findMetadataPda(umi, { mint }),
            mintAuthority: signer,
            payer: signer,
            updateAuthority: signer,
        }

        let data: DataV2Args = {
            name: "Solana Class Token",
            symbol: "SCT",
            uri: "https://gist.githubusercontent.com/ItsSVK/72c9227f88c76d8be260189c89aa003d/raw/ae5afdff8be30e3910a8d7d59b4b94cc955d94d9",
            sellerFeeBasisPoints: 0,
            creators: null,
            collection: null,
            uses: null,
        }

        let args: CreateMetadataAccountV3InstructionArgs = {
            data,
            isMutable: true,
            collectionDetails: null,
        }

        let tx = createMetadataAccountV3(
            umi,
            {
                ...accounts,
                ...args
            }
        )

        let result = await tx.sendAndConfirm(umi);
        console.log(bs58.encode(result.signature)); //8HJXjyPsUbZGZEtfc4JcJAzG7y5z1PovzQnYsQFXDKKHSZaDLWz1CwAoD83RGLRvWQeux72dBYF5fgACRZsd1Mz
    } catch(e) {
        console.error(`Oops, something went wrong: ${e}`)
    }
})();

// https://explorer.solana.com/tx/8HJXjyPsUbZGZEtfc4JcJAzG7y5z1PovzQnYsQFXDKKHSZaDLWz1CwAoD83RGLRvWQeux72dBYF5fgACRZsd1Mz?cluster=devnet