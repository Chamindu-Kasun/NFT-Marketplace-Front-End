import Image from "next/image";
import nft01 from "../public/assets/NFT_IMAGES/nft_05.jpg";
import nft02 from "../public/assets/NFT_IMAGES/nft_02.jpg";
import nft03 from "../public/assets/NFT_IMAGES/nft_03.jpg";
import nft04 from "../public/assets/NFT_IMAGES/nft_04.jpg";

//UI showing in large screens
const CarouselLargeScreenView: React.FC = () => {
  const NFTItem: React.FC = () => {
    return (
      <div className="nft-card-wrapper">
        <div className="nft-card nft-card-side">
          <div className="nft-image-container">
            <Image alt="featured nft" src={nft02} height={350} className="nft-image" />
            <div className="nft-overlay">
              <div className="nft-overlay-content">
                <span className="nft-price">2.5 AVAX</span>
                <button className="nft-view-btn">View NFT</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const NFTItemSelected: React.FC = () => {
    return (
      <div className="nft-card-wrapper px-3">
        <div className="nft-card nft-card-featured">
          <div className="nft-image-container">
            <Image alt="featured nft" src={nft01} height={450} className="nft-image" />
            <div className="nft-featured-badge">Featured</div>
            <div className="nft-overlay">
              <div className="nft-overlay-content">
                <h4 className="nft-title">Cosmic Dream #001</h4>
                <span className="nft-price">5.2 AVAX</span>
                <div className="nft-actions">
                  <button className="nft-buy-btn">Buy Now</button>
                  <button className="nft-favorite-btn">♡</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="d-flex pt-5 align-items-center">
      <NFTItem />
      <NFTItemSelected />
      <NFTItem />
    </div>
  );
};

//UI showing in small screens
const CarouselSmallScreenView: React.FC = () => {
  const NFTItemSelected = () => {
    return (
      <div className="p-5 d-flex justify-content-center align-items-center">
        <div className="nft-card nft-card-mobile-featured">
          <div className="nft-image-container">
            <Image
              alt="featured nft"
              src={nft03}
              height={300}
              className="nft-image"
            />
            <div className="nft-mobile-overlay">
              <div className="nft-overlay-content">
                <h5 className="nft-title">Digital Horizon</h5>
                <span className="nft-price">3.8 AVAX</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const NFTItemNotSelected = () => {
    return (
      <div className="d-flex align-items-center justify-content-center px-3">
        <div className="nft-card nft-card-small">
          <div className="nft-image-container">
            <Image
              alt="featured nft"
              src={nft04}
              height={200}
              className="nft-image"
            />
            <div className="nft-small-overlay">
              <span className="nft-small-price">1.5 AVAX</span>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="d-flex flex-column align-items-center">
      <NFTItemSelected />
      <div className="d-flex pt-3">
        <NFTItemNotSelected />
        <NFTItemNotSelected />
      </div>
    </div>
  );
};

const TopNFTsForSale: React.FC = () => {
  return (
    <div className="px-4 px-md-5">
      <div className="pt-5 pb-4">
        <h3 className="top-featured-nfts-label">Featured NFTs</h3>
        <span className="top-featured-nfts-description">
          Discover trending NFTs and popular collections in our marketplace
        </span>
      </div>
      <div className="d-none d-lg-block">
        <CarouselLargeScreenView />
      </div>
      <div className="d-block d-lg-none">
        <CarouselSmallScreenView />
      </div>
    </div>
  );
};

export default TopNFTsForSale;