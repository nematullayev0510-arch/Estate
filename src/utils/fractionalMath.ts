/**
 * Calculates the share price based on total property value and number of shares.
 * @param totalValue Total market value of the property in USD
 * @param numberOfShares Total number of shares to divide the property into
 * @returns Price per share in USD
 */
export const calculateSharePrice = (totalValue: number, numberOfShares: number): number => {
  if (numberOfShares <= 0) return 0;
  return totalValue / numberOfShares;
};

/**
 * Calculates the Annual ROI (Return on Investment) based on average monthly rent.
 * @param totalValue Total market value of the property in USD
 * @param averageMonthlyRent Average monthly rent in the district in USD
 * @param managementFeePercentage Annual management fee percentage (e.g., 2 for 2%)
 * @returns Annual ROI percentage
 */
export const calculateROI = (
  totalValue: number,
  averageMonthlyRent: number,
  managementFeePercentage: number = 2
): number => {
  if (totalValue <= 0) return 0;
  
  const grossAnnualIncome = averageMonthlyRent * 12;
  const managementFee = (totalValue * managementFeePercentage) / 100;
  const netAnnualIncome = grossAnnualIncome - managementFee;
  
  return (netAnnualIncome / totalValue) * 100;
};

/**
 * Converts USD to UZS based on a given exchange rate.
 * @param amountUsd Amount in USD
 * @param exchangeRate Current exchange rate (e.g., 12500)
 * @returns Amount in UZS
 */
export const convertUsdToUzs = (amountUsd: number, exchangeRate: number): number => {
  return amountUsd * exchangeRate;
};
