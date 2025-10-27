import React, { useState } from "react";
import Layout from "../components/Layout";
import MintNFT from "../components/MintNFT";
import { Container, Row, Col, Card } from "react-bootstrap";
import { useWalletContext } from "../context/wallletContext";

const CreateNFT: React.FC = () => {
  const { walletAddress } = useWalletContext();
  const [mintedNFTs, setMintedNFTs] = useState<{tokenId: string, tokenURI: string, name: string}[]>([]);

  const handleMintSuccess = (tokenId: string, tokenURI: string) => {
    // Add the newly minted NFT to our local state
    // In a real app, you'd fetch this from the blockchain or your backend
    setMintedNFTs(prev => [...prev, { tokenId, tokenURI, name: `NFT #${tokenId}` }]);
  };

  return (
    <Layout>
      <Container fluid className="px-3 px-md-4 px-lg-5 py-5">
        <div className="create-nft-page">
          <div className="text-center mb-5">
            <h1 className="create-nft-title">Create Your NFT</h1>
            <p className="create-nft-subtitle">
              Turn your digital art, music, or collectibles into NFTs on the testnet
            </p>
          </div>

          {!walletAddress ? (
            <Card className="text-center p-5">
              <Card.Body>
                <h3>Connect Your Wallet</h3>
                <p>Please connect your wallet to start creating NFTs</p>
              </Card.Body>
            </Card>
          ) : (
            <>
              <Row className="justify-content-center mb-5">
                <Col md={8} lg={6}>
                  <Card className="create-nft-card">
                    <Card.Body className="text-center p-4">
                      <h3 className="mb-3">Ready to Create?</h3>
                      <p className="mb-4">
                        Create your unique NFT with custom metadata, attributes, and artwork.
                        Your NFT will be minted on the testnet where you can earn test tokens.
                      </p>
                      <MintNFT onMintSuccess={handleMintSuccess} />
                    </Card.Body>
                  </Card>
                </Col>
              </Row>

              {mintedNFTs.length > 0 && (
                <Row>
                  <Col>
                    <h3 className="mb-4">Your Created NFTs</h3>
                    <Row>
                      {mintedNFTs.map((nft, index) => (
                        <Col key={index} md={6} lg={4} className="mb-4">
                          <Card className="h-100">
                            <Card.Body>
                              <Card.Title>{nft.name}</Card.Title>
                              <Card.Text>
                                <strong>Token ID:</strong> #{nft.tokenId}
                              </Card.Text>
                              <Card.Text className="text-success">
                                ✅ Successfully Created
                              </Card.Text>
                              <small className="text-muted">
                                You can now list this NFT for sale in the marketplace
                              </small>
                            </Card.Body>
                          </Card>
                        </Col>
                      ))}
                    </Row>
                  </Col>
                </Row>
              )}

              <Row className="mt-5">
                <Col>
                  <Card className="info-card">
                    <Card.Body>
                      <h4>How It Works</h4>
                      <Row className="mt-3">
                        <Col md={4}>
                          <div className="info-step text-center">
                            <div className="step-number">1</div>
                            <h6>Create</h6>
                            <p>Upload your artwork and add metadata</p>
                          </div>
                        </Col>
                        <Col md={4}>
                          <div className="info-step text-center">
                            <div className="step-number">2</div>
                            <h6>Mint</h6>
                            <p>Your NFT gets created on the blockchain</p>
                          </div>
                        </Col>
                        <Col md={4}>
                          <div className="info-step text-center">
                            <div className="step-number">3</div>
                            <h6>Sell</h6>
                            <p>List your NFT in the marketplace and earn testnet tokens</p>
                          </div>
                        </Col>
                      </Row>
                    </Card.Body>
                  </Card>
                </Col>
              </Row>
            </>
          )}
        </div>
      </Container>
    </Layout>
  );
};

export default CreateNFT;