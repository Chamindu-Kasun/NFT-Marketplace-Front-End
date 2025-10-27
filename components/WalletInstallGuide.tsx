import React, { useState } from "react";
import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

interface WalletInstallGuideProps {
  show: boolean;
  onHide: () => void;
}

const WalletInstallGuide: React.FC<WalletInstallGuideProps> = ({ show, onHide }) => {
  const [activeStep, setActiveStep] = useState(1);

  const walletOptions = [
    {
      name: "MetaMask",
      logo: "🦊",
      description: "Most popular wallet for beginners",
      url: "https://metamask.io/download/",
      tutorial: "https://www.youtube.com/embed/YVgfHZMFFFQ?si=Nx7wJmMm-fVwBkRk"
    },
    {
      name: "Coinbase Wallet",
      logo: "🔵",
      description: "Easy to use, great for beginners",
      url: "https://www.coinbase.com/wallet",
      tutorial: "https://www.youtube.com/embed/X9ArIQpJbqo?si=abc123def456ghi"
    },
    {
      name: "Trust Wallet",
      logo: "🛡️",
      description: "Mobile-friendly wallet",
      url: "https://trustwallet.com/",
      tutorial: "https://www.youtube.com/embed/3XcBqCiKZuE?si=def456ghi789jkl"
    }
  ];

  const [selectedWallet, setSelectedWallet] = useState(walletOptions[0]);

  const handleWalletSelect = (wallet: typeof walletOptions[0]) => {
    setSelectedWallet(wallet);
    setActiveStep(2);
  };

  const resetModal = () => {
    setActiveStep(1);
    setSelectedWallet(walletOptions[0]);
  };

  const handleClose = () => {
    resetModal();
    onHide();
  };

  return (
    <Modal 
      show={show} 
      onHide={handleClose} 
      size="lg" 
      centered
      className="wallet-install-modal"
    >
      <Modal.Header closeButton className="border-0 pb-0">
        <Modal.Title className="w-100 text-center">
          <div className="wallet-icon mb-2">🚀</div>
          <h3>Welcome to NFT Marketplace!</h3>
        </Modal.Title>
      </Modal.Header>
      
      <Modal.Body className="px-4 pb-4">
        {activeStep === 1 && (
          <>
            <div className="text-center mb-4">
              <p className="lead mb-3">
                To use our NFT marketplace, you need a <strong>crypto wallet</strong> to:
              </p>
              <Row className="text-start">
                <Col md={6}>
                  <div className="feature-item mb-3">
                    <span className="feature-icon">🎨</span>
                    <span>Create and mint NFTs</span>
                  </div>
                  <div className="feature-item mb-3">
                    <span className="feature-icon">💰</span>
                    <span>Buy and sell NFTs</span>
                  </div>
                </Col>
                <Col md={6}>
                  <div className="feature-item mb-3">
                    <span className="feature-icon">🔒</span>
                    <span>Securely store your assets</span>
                  </div>
                  <div className="feature-item mb-3">
                    <span className="feature-icon">⚡</span>
                    <span>Earn testnet tokens</span>
                  </div>
                </Col>
              </Row>
            </div>

            <h5 className="text-center mb-3">Choose a wallet to get started:</h5>
            
            <Row>
              {walletOptions.map((wallet, index) => (
                <Col md={4} key={index} className="mb-3">
                  <Card 
                    className="wallet-option-card h-100"
                    onClick={() => handleWalletSelect(wallet)}
                    style={{ cursor: 'pointer' }}
                  >
                    <Card.Body className="text-center">
                      <div className="wallet-logo mb-2">{wallet.logo}</div>
                      <Card.Title className="h6">{wallet.name}</Card.Title>
                      <Card.Text className="small text-muted">
                        {wallet.description}
                      </Card.Text>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>

            <div className="text-center mt-3">
              <small className="text-muted">
                Don't worry - it's free and takes just a few minutes!
              </small>
            </div>
          </>
        )}

        {activeStep === 2 && (
          <>
            <div className="text-center mb-4">
              <h4>Installing {selectedWallet.name} {selectedWallet.logo}</h4>
              <p className="text-muted">Follow this quick tutorial to set up your wallet</p>
            </div>

            <div className="tutorial-container mb-4">
              <div className="video-wrapper">
                <iframe
                  width="100%"
                  height="315"
                  src={selectedWallet.tutorial}
                  title={`How to install ${selectedWallet.name}`}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="tutorial-video"
                ></iframe>
              </div>
            </div>

            <div className="installation-steps">
              <h6 className="mb-3">Quick Steps:</h6>
              <ol className="installation-list">
                <li>Click the download button below</li>
                <li>Install the {selectedWallet.name} browser extension</li>
                <li>Create a new wallet and save your seed phrase securely</li>
                <li>Come back and click "Connect Wallet"</li>
              </ol>
            </div>

            <div className="text-center">
              <Button 
                variant="primary" 
                size="lg"
                href={selectedWallet.url}
                target="_blank"
                className="download-btn mb-3"
              >
                Download {selectedWallet.name} {selectedWallet.logo}
              </Button>
              <br />
              <Button 
                variant="outline-secondary"
                onClick={() => setActiveStep(1)}
                size="sm"
              >
                ← Choose Different Wallet
              </Button>
            </div>

            <div className="alert alert-info mt-3">
              <small>
                <strong>🛡️ Security Tip:</strong> Never share your seed phrase with anyone! 
                The seed phrase is your key to your wallet.
              </small>
            </div>
          </>
        )}
      </Modal.Body>

      <Modal.Footer className="border-0 justify-content-center">
        <Button variant="secondary" onClick={handleClose}>
          I'll Install Later
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default WalletInstallGuide;