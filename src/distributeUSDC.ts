import { ethers } from "ethers";
import * as dotenv from "dotenv";

// Load environment variables from .env file
dotenv.config();

// Replace with your contract's deployed address
const tokenDistributorAddress = process.env.TOKEN_DISTRIBUTOR_ADDRESS!;
const usdcAddress = process.env.USDC_ADDRESS!;

// Replace with your Ethereum node provider URL
const providerUrl = process.env.PROVIDER_URL!;
const masterPrivateKey = process.env.MASTER_PRIVATE_KEY!; // Store this securely in the backend

// ABI of the TokenDistributor
const tokenDistributorABI = [
    "function distributeTokens(address tokenAddress, address[] calldata recipients, uint256[] calldata amounts) external"
];

// ABI of the USDC
const usdcABI = [
    "function transfer(address recipient, uint256 amount) public returns (bool)",
    "function balanceOf(address owner) public view returns (uint256)"
];

async function main() {
    const provider = new ethers.providers.JsonRpcProvider(providerUrl);
    const wallet = new ethers.Wallet(masterPrivateKey, provider);

    const tokenDistributor = new ethers.Contract(tokenDistributorAddress, tokenDistributorABI, wallet);
    
    // Define the recipients and amounts
    const recipients = [
        "ADDRESS_1", // Replace with actual addresses
        "ADDRESS_2", // Replace with actual addresses
        "ADDRESS_3"  // Replace with actual addresses
    ];
    const amounts = [
        ethers.utils.parseUnits("200", 18),
        ethers.utils.parseUnits("300", 18),
        ethers.utils.parseUnits("500", 18)
    ];

    // Send USDC
    const tx = await tokenDistributor.distributeTokens(usdcAddress, recipients, amounts);
    console.log("Transaction sent:", tx);
    
    // Wait for the transaction to be mined
    await tx.wait();
    console.log("Transaction mined:", tx.hash);

    // Check balances
    const usdc = new ethers.Contract(usdcAddress, usdcABI, wallet);
    for (const recipient of recipients) {
        const balance = await usdc.balanceOf(recipient);
        console.log(`Balance of ${recipient}: ${ethers.utils.formatUnits(balance, 18)} USDC`);
    }
}

main().catch((error) => {
    console.error("Error:", error);
});