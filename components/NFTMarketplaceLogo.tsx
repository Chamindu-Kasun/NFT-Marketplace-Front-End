import React from "react";

interface NFTMarketplaceLogoProps {
  size?: number;
  darkMode?: boolean;
  showText?: boolean;
  className?: string;
}

const NFTMarketplaceLogo: React.FC<NFTMarketplaceLogoProps> = ({ 
  size = 40, 
  darkMode = false, 
  showText = true,
  className = ""
}) => {
  const logoColor = darkMode ? "#ffffff" : "#667eea";
  const textColor = darkMode ? "#ffffff" : "#333333";
  const accentColor = "#764ba2";

  return (
    <div className={`nft-marketplace-logo d-flex align-items-center ${className}`}>
      {/* SVG Logo */}
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="logo-icon"
      >
        {/* Gradient Definition */}
        <defs>
          <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: logoColor, stopOpacity: 1 }} />
            <stop offset="100%" style={{ stopColor: accentColor, stopOpacity: 1 }} />
          </linearGradient>
        </defs>
        
        {/* Outer Circle */}
        <circle
          cx="50"
          cy="50"
          r="45"
          stroke="url(#logoGradient)"
          strokeWidth="4"
          fill="none"
        />
        
        {/* Inner Diamond Shape (representing NFT) */}
        <path
          d="M50 20 L70 40 L50 80 L30 40 Z"
          fill="url(#logoGradient)"
          opacity="0.8"
        />
        
        {/* Smaller accent shapes */}
        <circle cx="35" cy="35" r="3" fill={accentColor} opacity="0.6" />
        <circle cx="65" cy="35" r="3" fill={accentColor} opacity="0.6" />
        <circle cx="50" cy="65" r="4" fill={logoColor} opacity="0.8" />
        
        {/* Connection lines */}
        <path
          d="M35 35 L50 20 L65 35"
          stroke={logoColor}
          strokeWidth="2"
          fill="none"
          opacity="0.5"
        />
      </svg>
      
      {/* Logo Text */}
      {showText && (
        <div className="logo-text ms-2">
          <span 
            className="logo-main-text"
            style={{ 
              color: textColor,
              fontFamily: '"Bebas Neue", cursive',
              fontSize: size * 0.6,
              fontWeight: 'bold',
              letterSpacing: '1px'
            }}
          >
            NFT
          </span>
          <span 
            className="logo-sub-text"
            style={{ 
              color: accentColor,
              fontFamily: '"Bebas Neue", cursive',
              fontSize: size * 0.6,
              fontWeight: 'bold',
              letterSpacing: '1px'
            }}
          >
            Market
          </span>
        </div>
      )}
    </div>
  );
};

export default NFTMarketplaceLogo;