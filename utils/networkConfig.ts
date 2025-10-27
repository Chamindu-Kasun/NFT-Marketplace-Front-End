export interface NetworkConfig {
  name: string;
  chainId: number;
  rpcUrl: string;
  blockExplorer: string;
  nativeCurrency: {
    name: string;
    symbol: string;
    decimals: number;
  };
  contracts: {
    marketplace: string;
    nftCollection: string;
  };
}

export const SUPPORTED_NETWORKS: { [key: number]: NetworkConfig } = {
  // Avalanche Fuji Testnet
  43113: {
    name: "Avalanche Fuji Testnet",
    chainId: 43113,
    rpcUrl: "https://api.avax-test.network/ext/bc/C/rpc",
    blockExplorer: "https://testnet.snowtrace.io",
    nativeCurrency: {
      name: "Avalanche",
      symbol: "AVAX",
      decimals: 18,
    },
    contracts: {
      marketplace: "0x58d1a81257BD52730d4D2eA2D477FEDe02a54Bb8", // Your existing contract
      nftCollection: "0x0000000000000000000000000000000000000000", // To be deployed
    },
  },
  
  // Ethereum Goerli Testnet
  5: {
    name: "Goerli Testnet",
    chainId: 5,
    rpcUrl: "https://goerli.infura.io/v3/YOUR_INFURA_KEY",
    blockExplorer: "https://goerli.etherscan.io",
    nativeCurrency: {
      name: "Goerli Ether",
      symbol: "GoerliETH",
      decimals: 18,
    },
    contracts: {
      marketplace: "0x0000000000000000000000000000000000000000", // To be deployed
      nftCollection: "0x0000000000000000000000000000000000000000", // To be deployed
    },
  },
  
  // Polygon Mumbai Testnet
  80001: {
    name: "Polygon Mumbai",
    chainId: 80001,
    rpcUrl: "https://rpc-mumbai.maticvigil.com",
    blockExplorer: "https://mumbai.polygonscan.com",
    nativeCurrency: {
      name: "MATIC",
      symbol: "MATIC",
      decimals: 18,
    },
    contracts: {
      marketplace: "0x0000000000000000000000000000000000000000", // To be deployed
      nftCollection: "0x0000000000000000000000000000000000000000", // To be deployed
    },
  },
  
  // Binance Smart Chain Testnet
  97: {
    name: "BSC Testnet",
    chainId: 97,
    rpcUrl: "https://data-seed-prebsc-1-s1.binance.org:8545",
    blockExplorer: "https://testnet.bscscan.com",
    nativeCurrency: {
      name: "Binance Coin",
      symbol: "tBNB",
      decimals: 18,
    },
    contracts: {
      marketplace: "0x0000000000000000000000000000000000000000", // To be deployed
      nftCollection: "0x0000000000000000000000000000000000000000", // To be deployed
    },
  },
};

export const DEFAULT_NETWORK = SUPPORTED_NETWORKS[43113]; // Avalanche Fuji

export const getNetworkConfig = (chainId: number): NetworkConfig | null => {
  return SUPPORTED_NETWORKS[chainId] || null;
};

export const isNetworkSupported = (chainId: number): boolean => {
  return chainId in SUPPORTED_NETWORKS;
};