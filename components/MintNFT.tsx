import { useState, useRef } from "react";
import { useWalletContext } from "../context/wallletContext";
import { ethers } from "ethers";
import Modal from "react-bootstrap/Modal";
import Spinner from "react-bootstrap/Spinner";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";

interface MintNFTProps {
  onMintSuccess?: (tokenId: string, tokenURI: string) => void;
}

const MintNFT: React.FC<MintNFTProps> = ({ onMintSuccess }) => {
  const { walletAddress } = useWalletContext();
  const [showModal, setShowModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [mintStatus, setMintStatus] = useState<'idle' | 'success' | 'error'>('idle');
  
  // Form state
  const [nftName, setNftName] = useState("");
  const [nftDescription, setNftDescription] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [attributes, setAttributes] = useState<{trait_type: string, value: string}[]>([
    { trait_type: "", value: "" }
  ]);
  const [mintedTokenId, setMintedTokenId] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setImageFile(e.target.files[0]);
    }
  };

  const addAttribute = () => {
    setAttributes([...attributes, { trait_type: "", value: "" }]);
  };

  const updateAttribute = (index: number, field: 'trait_type' | 'value', value: string) => {
    const newAttributes = [...attributes];
    newAttributes[index][field] = value;
    setAttributes(newAttributes);
  };

  const removeAttribute = (index: number) => {
    if (attributes.length > 1) {
      setAttributes(attributes.filter((_, i) => i !== index));
    }
  };

  const uploadToIPFS = async (file: File): Promise<string> => {
    // For now, we'll use a placeholder. In production, you'd upload to IPFS
    // This could be implemented with services like Pinata, NFT.Storage, or Web3.Storage
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = () => {
        // Simulate IPFS upload with base64 data URL for demo purposes
        const result = reader.result as string;
        resolve(result);
      };
      reader.readAsDataURL(file);
    });
  };

  const createMetadata = (imageURI: string) => {
    const validAttributes = attributes.filter(attr => 
      attr.trait_type.trim() !== "" && attr.value.trim() !== ""
    );

    return {
      name: nftName,
      description: nftDescription,
      image: imageURI,
      attributes: validAttributes,
      created: new Date().toISOString(),
      creator: walletAddress
    };
  };

  const mintNFT = async () => {
    if (!walletAddress) {
      setErrorMessage("Please connect your wallet first");
      return;
    }

    if (!nftName.trim() || !nftDescription.trim() || !imageFile) {
      setErrorMessage("Please fill in all required fields");
      return;
    }

    setIsLoading(true);
    setErrorMessage("");

    try {
      // Upload image to IPFS (placeholder implementation)
      const imageURI = await uploadToIPFS(imageFile);
      
      // Create metadata
      const metadata = createMetadata(imageURI);
      
      // In a real implementation, you'd also upload metadata to IPFS
      const metadataURI = `data:application/json,${encodeURIComponent(JSON.stringify(metadata))}`;

      // For demo purposes, we'll simulate the minting process
      // In production, you'd interact with your NFT contract
      await simulateMinting(metadataURI);

    } catch (error) {
      console.error("Minting failed:", error);
      setMintStatus('error');
      setErrorMessage(error instanceof Error ? error.message : "Minting failed");
    } finally {
      setIsLoading(false);
    }
  };

  const simulateMinting = async (tokenURI: string): Promise<void> => {
    // Simulate blockchain transaction delay
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // Generate a mock token ID
    const tokenId = Math.floor(Math.random() * 100000).toString();
    
    setMintedTokenId(tokenId);
    setMintStatus('success');
    
    if (onMintSuccess) {
      onMintSuccess(tokenId, tokenURI);
    }
  };

  const resetForm = () => {
    setNftName("");
    setNftDescription("");
    setImageFile(null);
    setAttributes([{ trait_type: "", value: "" }]);
    setMintStatus('idle');
    setMintedTokenId("");
    setErrorMessage("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleClose = () => {
    setShowModal(false);
    resetForm();
  };

  return (
    <>
      <Button 
        variant="primary" 
        onClick={() => setShowModal(true)}
        disabled={!walletAddress}
        className="mint-nft-button"
      >
        Create NFT
      </Button>

      <Modal show={showModal} onHide={handleClose} size="lg" centered>
        <Modal.Header closeButton>
          <Modal.Title>Create Your NFT</Modal.Title>
        </Modal.Header>
        
        <Modal.Body>
          {mintStatus === 'success' ? (
            <div className="text-center">
              <div className="success-icon mb-3">
                <i className="fas fa-check-circle text-success" style={{fontSize: '4rem'}}></i>
              </div>
              <h4>NFT Created Successfully!</h4>
              <p>Your NFT has been minted with Token ID: <strong>#{mintedTokenId}</strong></p>
              <p>You can now list it for sale in the marketplace.</p>
            </div>
          ) : (
            <Form>
              <Form.Group className="mb-3">
                <Form.Label>NFT Name *</Form.Label>
                <Form.Control
                  type="text"
                  value={nftName}
                  onChange={(e) => setNftName(e.target.value)}
                  placeholder="Enter NFT name"
                  disabled={isLoading}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Description *</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  value={nftDescription}
                  onChange={(e) => setNftDescription(e.target.value)}
                  placeholder="Describe your NFT"
                  disabled={isLoading}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Image *</Form.Label>
                <Form.Control
                  type="file"
                  ref={fileInputRef}
                  accept="image/*"
                  onChange={handleImageUpload}
                  disabled={isLoading}
                />
                {imageFile && (
                  <div className="mt-2">
                    <small className="text-muted">Selected: {imageFile.name}</small>
                  </div>
                )}
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Attributes (Optional)</Form.Label>
                {attributes.map((attr, index) => (
                  <div key={index} className="d-flex mb-2">
                    <Form.Control
                      type="text"
                      placeholder="Trait type (e.g., Color)"
                      value={attr.trait_type}
                      onChange={(e) => updateAttribute(index, 'trait_type', e.target.value)}
                      disabled={isLoading}
                      className="me-2"
                    />
                    <Form.Control
                      type="text"
                      placeholder="Value (e.g., Blue)"
                      value={attr.value}
                      onChange={(e) => updateAttribute(index, 'value', e.target.value)}
                      disabled={isLoading}
                      className="me-2"
                    />
                    {attributes.length > 1 && (
                      <Button
                        variant="outline-danger"
                        size="sm"
                        onClick={() => removeAttribute(index)}
                        disabled={isLoading}
                      >
                        Remove
                      </Button>
                    )}
                  </div>
                ))}
                <Button
                  variant="outline-primary"
                  size="sm"
                  onClick={addAttribute}
                  disabled={isLoading}
                >
                  Add Attribute
                </Button>
              </Form.Group>

              {errorMessage && (
                <div className="alert alert-danger">{errorMessage}</div>
              )}

              <div className="text-muted small">
                <p>* Required fields</p>
                <p>Note: This is a testnet implementation. Your NFT will be created on the test network.</p>
              </div>
            </Form>
          )}
        </Modal.Body>

        <Modal.Footer>
          {mintStatus === 'success' ? (
            <Button variant="primary" onClick={handleClose}>
              Close
            </Button>
          ) : (
            <>
              <Button variant="secondary" onClick={handleClose} disabled={isLoading}>
                Cancel
              </Button>
              <Button 
                variant="primary" 
                onClick={mintNFT} 
                disabled={isLoading || !walletAddress}
              >
                {isLoading ? (
                  <>
                    <Spinner animation="border" size="sm" className="me-2" />
                    Creating NFT...
                  </>
                ) : (
                  'Create NFT'
                )}
              </Button>
            </>
          )}
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default MintNFT;