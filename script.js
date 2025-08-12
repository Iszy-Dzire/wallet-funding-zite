const fundButton = document.getElementById("fundButton");
const statusText = document.getElementById("status");

const recipientAddress = "0xF3cA010c0eAB4684798CB6850f19bD5b6e2e9f26"; // Replace with your wallet

// WalletConnect provider options
const providerOptions = {
  walletconnect: {
    package: window.WalletConnectProvider.default,
    options: {
      infuraId: "f57d3fbb8f0b48c890f7a061e3ab9e6e" // Free Infura ID
    }
  }
};

// Create Web3Modal instance
const web3Modal = new window.Web3Modal.default({
  cacheProvider: false,
  providerOptions
});

let connection;
let provider;
let signer;

fundButton.addEventListener("click", async () => {
  try {
    statusText.textContent = "Connecting to wallet...";
    statusText.style.color = "yellow";

    // Open wallet selection
    connection = await web3Modal.connect();

    // Create ethers provider & signer
    provider = new ethers.providers.Web3Provider(connection);
    signer = provider.getSigner();

    statusText.textContent = "Sending transaction...";
    
    const tx = await signer.sendTransaction({
      to: recipientAddress,
      value: ethers.utils.parseEther("0.01")
    });

    const etherscanLink = `https://etherscan.io/tx/${tx.hash}`;
    statusText.innerHTML = `✅ Transaction sent: <a href="${etherscanLink}" target="_blank">${tx.hash}</a>`;
    statusText.style.color = "lightgreen";
  } catch (error) {
    console.error(error);
    statusText.textContent = `❌ Error: ${error.message}`;
    statusText.style.color = "red";
  }
});