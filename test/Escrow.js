const { expect } = require("chai");
const { ethers } = require("hardhat");

const tokens = (n) => {
  return ethers.utils.parseUnits(n.toString(), "ether");
};

describe("Escrow", () => {
  let buyer, seller, inspector, lender;
  let realEstateContractDeployed;
  let escrowContractDeployed;
  it("should deploy", async () => {
    beforeEach(async () => {
      // Get all the signers
      [buyer, seller, inspector, lender] = await ethers.getSigners();

      // Deploy Real Estate contract
      const RealEstate = await ethers.getContractFactory("RealEstate");
      realEstateContractDeployed = await RealEstate.deploy();
      //console.log('RealEstate deployed to:', realEstateContractDeployed.address.length)
      // mint
      const transaaction = await realEstateContractDeployed
        .connect(seller)
        .mint(
          "https://ipfs.io/ipfs/QmTudSYeM7mz3PkYEWXWqPjomRPHogcMFSq7XAvsvsgAPS"
        );
      const receipt = await transaaction.wait();

      // Deploy Escrow contract
      const Escrow = await ethers.getContractFactory("Escrow");
      escrowContractDeployed = await Escrow.deploy(
        realEstateContractDeployed.address,
        seller.address,
        inspector.address,
        lender.address
      );
    });

    describe("Deployment", () => {
      it("should return nft address", async () => {
        const nftAddress = await escrowContractDeployed.nftAddress();
        expect(nftAddress).to.be.equal(realEstateContractDeployed.address);
      });
      it("should return seller address", async () => {
        const sellerAddress = await escrowContractDeployed.seller();
        expect(sellerAddress).to.be.equal(seller.address);
      });
      it("should return inspector address", async () => {
        const inspectorAddress = await escrowContractDeployed.inspector();
        expect(inspectorAddress).to.be.equal(inspector.address);
      });
      it("should return lender address", async () => {
        const lenderAddress = await escrowContractDeployed.lender();
        expect(lenderAddress).to.be.equal(lender.address);
      });
    });
  });
});
