import WeeksFavorite from "../components/WeeksFavorite";
import TopSearchesForWeek from "../components/TopSearchesForWeek";
import TopNFTsForSale from "../components/TopNFTsForSale";
import Layout from "../components/Layout";
import mainBannerImage from "../public/assets/NFT_IMAGES/nft_02.jpg";
import Image from "next/image";
import Head from "next/head";
import { useMode } from "../context/modeContext";
import NFTMarketplaceLogo from "../components/NFTMarketplaceLogo";

//Main banner
const MainBanner: React.FC = () => {
  const { mode } = useMode();
  return (
    <div className="main-banner-container px-4 px-md-5 py-5">
      <div className="pt-5">
        <div>
          <div>
            <div className="d-flex align-items-center mb-3">
              <NFTMarketplaceLogo 
                size={80} 
                darkMode={mode === "dark"} 
                showText={false}
              />
              <h1 className="main-banner-label ms-3 mb-0">
                NFT{" "}
                <span>
                  <br className="d-flex d-md-none" />
                  Marketplace
                </span>
              </h1>
            </div>
          </div>
          <span className="main-banner-description">
            Create, discover, and trade unique NFTs on the testnet. 
            Mint your own NFTs, build your collection, and earn testnet tokens 
            in our decentralized marketplace. Start your NFT journey today!
          </span>
        </div>
      </div>
      <div className="image-container d-flex justify-content-center justify-content-lg-end align-items-center">
        <div className="d-none d-md-block">
          <div className="main-banner-image-wrapper">
            <div className="main-banner-image-container">
              <Image alt="main banner nft" src={mainBannerImage} height={480} className="main-banner-nft-image" />
              <div className="main-banner-floating-elements">
                <div className="floating-element floating-element-1">💎</div>
                <div className="floating-element floating-element-2">🎨</div>
                <div className="floating-element floating-element-3">⚡</div>
                <div className="floating-element floating-element-4">🌟</div>
              </div>
              <div className="main-banner-glow-effect"></div>
            </div>
          </div>
        </div>
        <div className="d-block d-md-none">
          <div className="main-banner-image-wrapper-mobile">
            <div className="main-banner-image-container">
              <Image alt="main banner nft" src={mainBannerImage} height={310} className="main-banner-nft-image" />
              <div className="main-banner-glow-effect"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

//home page
export default function Home() {
  return (
    <div>
      <Head>
        <title>NFT Marketplace - Create, Trade & Collect NFTs</title>
      </Head>
      <Layout>
        <MainBanner />
        <WeeksFavorite />
        <TopSearchesForWeek />
        <TopNFTsForSale />
      </Layout>
    </div>
  );
}
