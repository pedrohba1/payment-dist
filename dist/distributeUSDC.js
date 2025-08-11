"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
const ethers_1 = require("ethers");
const dotenv = __importStar(require("dotenv"));
// Load environment variables from .env file
dotenv.config();
// Replace with your contract's deployed address
const tokenDistributorAddress = process.env.TOKEN_DISTRIBUTOR_ADDRESS;
const usdcAddress = process.env.USDC_ADDRESS;
// Replace with your Ethereum node provider URL
const providerUrl = process.env.PROVIDER_URL;
const masterPrivateKey = process.env.MASTER_PRIVATE_KEY; // Store this securely in the backend
// ABI of the TokenDistributor
const tokenDistributorABI = [
    "function distributeTokens(address tokenAddress, address[] calldata recipients, uint256[] calldata amounts) external"
];
// ABI of the USDC
const usdcABI = [
    "function transfer(address recipient, uint256 amount) public returns (bool)",
    "function balanceOf(address owner) public view returns (uint256)"
];
function main() {
    return __awaiter(this, void 0, void 0, function* () {
        const provider = new ethers_1.ethers.providers.JsonRpcProvider(providerUrl);
        const wallet = new ethers_1.ethers.Wallet(masterPrivateKey, provider);
        const tokenDistributor = new ethers_1.ethers.Contract(tokenDistributorAddress, tokenDistributorABI, wallet);
        // Define the recipients and amounts
        const recipients = [
            "ADDRESS_1",
            "ADDRESS_2",
            "ADDRESS_3" // Replace with actual addresses
        ];
        const amounts = [
            ethers_1.ethers.utils.parseUnits("200", 18),
            ethers_1.ethers.utils.parseUnits("300", 18),
            ethers_1.ethers.utils.parseUnits("500", 18)
        ];
        // Send USDC
        const tx = yield tokenDistributor.distributeTokens(usdcAddress, recipients, amounts);
        console.log("Transaction sent:", tx);
        // Wait for the transaction to be mined
        yield tx.wait();
        console.log("Transaction mined:", tx.hash);
        // Check balances
        const usdc = new ethers_1.ethers.Contract(usdcAddress, usdcABI, wallet);
        for (const recipient of recipients) {
            const balance = yield usdc.balanceOf(recipient);
            console.log(`Balance of ${recipient}: ${ethers_1.ethers.utils.formatUnits(balance, 18)} USDC`);
        }
    });
}
main().catch((error) => {
    console.error("Error:", error);
});
