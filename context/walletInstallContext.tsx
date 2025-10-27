import React, { createContext, useContext, useState } from "react";

interface WalletInstallContextProps {
  showInstallModal: boolean;
  setShowInstallModal: (show: boolean) => void;
  checkWalletAndShowModal: () => boolean;
}

const WalletInstallContext = createContext<WalletInstallContextProps>({
  showInstallModal: false,
  setShowInstallModal: () => {},
  checkWalletAndShowModal: () => false,
});

export const WalletInstallProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [showInstallModal, setShowInstallModal] = useState(false);

  const checkWalletAndShowModal = (): boolean => {
    if (typeof window !== "undefined") {
      const customWindow = window as any;
      if (!customWindow?.ethereum) {
        setShowInstallModal(true);
        return false; // No wallet found
      }
      return true; // Wallet found
    }
    return false;
  };

  return (
    <WalletInstallContext.Provider
      value={{
        showInstallModal,
        setShowInstallModal,
        checkWalletAndShowModal,
      }}
    >
      {children}
    </WalletInstallContext.Provider>
  );
};

export const useWalletInstall = () => {
  const context = useContext(WalletInstallContext);
  if (!context) {
    throw new Error("useWalletInstall must be used within a WalletInstallProvider");
  }
  return context;
};