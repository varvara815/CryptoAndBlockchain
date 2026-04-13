# MyToken - Hardhat ERC20 Project

This document outlines the development process of the MyToken ERC20 project. The project was built using **Hardhat v2.28.6** and includes a complete smart contract, deployment scripts, and a comprehensive test suite. The final contract is deployed to the Sepolia testnet.

## Step 1: Project Setup

The development environment was configured with the following steps:

1.  **Initialize Project:** A new Node.js project was initialized.
    ```bash
    npm init -y
    ```
2.  **Install Dependencies:** Key dependencies were installed using npm.
    ```bash
    npm install --save-dev hardhat
    npm install @openzeppelin/contracts dotenv
    ```
3.  **Create Hardhat Project:** A new Hardhat project was created, which set up the default directory structure.
    ```bash
    npx hardhat
    ```


## Step 2: Initial Contract & Script Implementation

1.  **`MyToken.sol`:** An initial ERC20 contract was created in `contracts/MyToken.sol`, inheriting from OpenZeppelin's `ERC20.sol`.
2.  **`deploy.js`:** A deployment script was created in `scripts/deploy.js` to deploy the `MyToken` contract.


## Step 3: Local Deployment

1. **Compile the contract:**
   ```bash
   npx hardhat compile
   ```

2. **Start a local Hardhat network (in a separate terminal):**
   ```bash
   npx hardhat node
   ```

3. **Deploy the contract to the local network:**
   ```bash
   npx hardhat run scripts/deploy.js --network localhost
   ```

   **Issues encountered and resolved:**
   - `ECONNREFUSED` – fixed by starting `npx hardhat node` in another terminal.
   - `ethers.utils.parseEther is not a function` – updated to `ethers.parseEther` (ethers v6 change).
   - `myToken.deployed is not a function` – removed the deprecated `.deployed()` call.
   - `MyToken deployed to: undefined` – replaced `myToken.address` with `myToken.target`.

**Result:** The contract was successfully deployed to the local Hardhat network.


## Step 4: Test the Token

1. **Create test file:** `test/MyToken.test.js` with tests for deployment, transfers, and balance checks.

2. **Run the tests:**
   ```bash
   npx hardhat test
   ```

   **Issue encountered and resolved:**
   - The test expecting insufficient balance failed because OpenZeppelin v5+ uses custom errors (`ERC20InsufficientBalance`) instead of string messages. Updated the assertion from `revertedWith(...)` to `revertedWithCustomError(myToken, "ERC20InsufficientBalance")`.

**Result:** All tests for the initial contract functionality passed.

## Step 5: Extend Functionality (Minting) & Final Tests

1. **Extend the contract:** Modified `MyToken.sol` to inherit from OpenZeppelin's `Ownable` and added a `mint` function with the `onlyOwner` modifier.

2. **Add minting tests:** Wrote new test cases to verify that only the owner can mint tokens and that total supply increases correctly.

3. **Run all tests again:**
   ```bash
   npx hardhat test
   ```

**Result:** All 6 tests passed, confirming full functionality (deployment, transfers, minting, and access control).


## Final Deliverables

- **Solidity Contract:** `contracts/MyToken.sol`
- **Deployment Script:** `scripts/deploy.js`
- **Test Suite:** `test/MyToken.test.js`


## Step 6: Public Deployment to Sepolia

The final step was to deploy the contract to a public test network to make it accessible to everyone and to fulfill the assignment's final deliverable.

1.  **Security Setup (.env):** A `.env` file was created to securely store sensitive information. It was populated with the `PRIVATE_KEY` for the deployment wallet and the `SEPOLIA_RPC_URL` from a node provider. This file is included in `.gitignore` to prevent committing secrets.
2.  **Hardhat Configuration:** The `hardhat.config.js` file was updated to include a network configuration for `sepolia`. This configuration securely reads the RPC URL and private key from the `.env` file using the `dotenv` package.
3.  **Deployment:** The contract was deployed to the Sepolia testnet using the command:
    `npx hardhat run scripts/deploy.js --network sepolia`
4.  **Result:** The contract was successfully deployed and is now live on the Sepolia testnet at the following address:
    - **Contract Address:** `0xF888d2EeE28f2272e1d0629185C719a8EF4e3Adb`
    - **Etherscan Link:** [https://sepolia.etherscan.io/address/0xF888d2EeE28f2272e1d0629185C719a8EF4e3Adb](https://sepolia.etherscan.io/address/0xF888d2EeE28f2272e1d0629185C719a8EF4e3Adb)

    ![MyToken Sepolia Deployment](images/mytoken_sepolia_deployment.png)