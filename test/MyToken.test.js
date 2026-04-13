const { expect } = require('chai');
const { ethers } = require('hardhat');

describe('MyToken', function () {
  let MyToken, myToken, owner, addr1, addr2;

  // Deploy a fresh contract before each test
  beforeEach(async function () {
    MyToken = await ethers.getContractFactory('MyToken');
    [owner, addr1, addr2] = await ethers.getSigners();
    myToken = await MyToken.deploy(ethers.parseEther('1000000'));
  });

  describe('Deployment', function () {
    it('Should assign the total supply of tokens to the owner', async function () {
      const ownerBalance = await myToken.balanceOf(owner.address);
      // Total supply must equal the owner's balance
      expect(await myToken.totalSupply()).to.equal(ownerBalance);
    });

    it('Should deploy with correct initial supply', async function () {
      const ownerBalance = await myToken.balanceOf(owner.address);
      expect(ownerBalance).to.equal(ethers.parseEther('1000000'));
    });
  });

  describe('Transactions', function () {
    it('Should transfer tokens between accounts', async function () {
      // Transfer 50 tokens from owner to addr1
      await myToken.transfer(addr1.address, 50);
      const addr1Balance = await myToken.balanceOf(addr1.address);
      expect(addr1Balance).to.equal(50);

      // Transfer 50 tokens from addr1 to addr2 (signing as addr1)
      await myToken.connect(addr1).transfer(addr2.address, 50);
      const addr2Balance = await myToken.balanceOf(addr2.address);
      expect(addr2Balance).to.equal(50);
    });

    it("Should fail if sender doesn't have enough tokens", async function () {
      const initialOwnerBalance = await myToken.balanceOf(owner.address);

      // Attempt to send 1 token from addr1 (which has 0 tokens) to owner
      await expect(myToken.connect(addr1).transfer(owner.address, 1))
        .to.be.revertedWithCustomError(myToken, 'ERC20InsufficientBalance')
        .withArgs(addr1.address, 0, 1);

      // Owner's balance should remain unchanged
      expect(await myToken.balanceOf(owner.address)).to.equal(
        initialOwnerBalance,
      );
    });
  });

  describe('Minting', function () {
    it('Should allow the owner to mint tokens', async function () {
      const initialTotalSupply = await myToken.totalSupply();
      const mintAmount = ethers.parseEther('1000');

      await myToken.mint(addr1.address, mintAmount);

      // Verify addr1 received the minted tokens
      expect(await myToken.balanceOf(addr1.address)).to.equal(mintAmount);
      // Total supply increased by mintAmount (bigint addition)
      expect(await myToken.totalSupply()).to.equal(
        initialTotalSupply + mintAmount,
      );
    });

    it('Should not allow non-owners to mint tokens', async function () {
      const mintAmount = ethers.parseEther('1000');

      // Attempt to mint from addr1 (not the owner)
      await expect(myToken.connect(addr1).mint(addr1.address, mintAmount))
        .to.be.revertedWithCustomError(myToken, 'OwnableUnauthorizedAccount')
        .withArgs(addr1.address);
    });
  });
});
