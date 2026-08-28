require("@nomicfoundation/hardhat-toolbox");

/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
  solidity: "0.8.20",
  networks: {
    mumbai: {
      url: "https://polygon-mumbai.g.alchemy.com/v2/demo", // placeholder - replace with actual RPC URL
      accounts: [] // placeholder - replace with actual private keys or use a different method
    }
  }
};
