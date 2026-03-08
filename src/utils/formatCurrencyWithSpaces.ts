export function formatCurrencyWithSpaces(value: number): string {
  if (value === 0) {
    return "0"
  }
  if (!value) {
    return "";
  }
  const formatted = value.toFixed(2);

  const [integerPart, decimalPart] = formatted.split(".");

  const withSpaces = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, " ");

  return `${withSpaces}.${decimalPart}`;
}
