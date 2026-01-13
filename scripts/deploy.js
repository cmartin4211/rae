// scripts/deploy.js

const hre = require("hardhat");

async function main() {
  const [deployer] = await hre.ethers.getSigners();
  console.log("Deploying with account:", deployer.address);

  const NFTContract = await hre.ethers.getContractFactory("YourNFTContract");
  const nft = await NFTContract.deploy();
  await nft.deployed();
  console.log("✅ NFT deployed to:", nft.address);

  const AuctionContract = await hre.ethers.getContractFactory("YourAuctionContract");
  const auction = await AuctionContract.deploy();
  await auction.deployed();
  console.log("✅ Auction deployed to:", auction.address);
}

main().catch((error) => {
  console.error("❌ Deployment error:", error);
  process.exitCode = 1;
});
