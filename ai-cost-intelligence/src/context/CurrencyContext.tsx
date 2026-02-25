"use client";
import React, { createContext, useContext, useState, useEffect } from "react";

export type Currency = {
  label: string;
  code: string;
  symbol: string;
  rate: number;
};

export const currencies: Currency[] = [
  { label: "USD - Dollar", code: "USD", symbol: "$", rate: 1 },
  { label: "EUR - Euro", code: "EUR", symbol: "€", rate: 0.92 },
  { label: "INR - Rupee", code: "INR", symbol: "₹", rate: 82.9 },
  { label: "JPY - Yen", code: "JPY", symbol: "¥", rate: 150.45 },
];

type CurrencyContextType = {
  selectedCurrency: Currency;
  setSelectedCurrency: (currency: Currency) => void;
  formatPrice: (amountInUSD: number, fractionDigits?: number) => string;
  convertPrice: (amountInUSD: number) => number;
};

const CurrencyContext = createContext<CurrencyContextType | undefined>(
  undefined,
);

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const [selectedCurrency, setSelectedCurrencyState] = useState<Currency>(
    currencies[0],
  );

  useEffect(() => {
    const saved = localStorage.getItem("currency-preference");
    if (saved) {
      const found = currencies.find((c) => c.code === saved);
      if (found) setSelectedCurrencyState(found);
    }
  }, []);

  const setSelectedCurrency = (currency: Currency) => {
    setSelectedCurrencyState(currency);
    localStorage.setItem("currency-preference", currency.code);
  };

  const convertPrice = (amountInUSD: number) => {
    return amountInUSD * selectedCurrency.rate;
  };

  const formatPrice = (amountInUSD: number, fractionDigits: number = 2) => {
    const converted = convertPrice(amountInUSD);

    // For very small numbers (like cost per token), we might need more digits
    const actualDigits =
      amountInUSD < 0.01 && fractionDigits === 2 ? 4 : fractionDigits;

    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: selectedCurrency.code,
      minimumFractionDigits: actualDigits,
      maximumFractionDigits: actualDigits,
    }).format(converted);
  };

  return (
    <CurrencyContext.Provider
      value={{
        selectedCurrency,
        setSelectedCurrency,
        formatPrice,
        convertPrice,
      }}
    >
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const context = useContext(CurrencyContext);
  if (context === undefined) {
    throw new Error("useCurrency must be used within a CurrencyProvider");
  }
  return context;
}
