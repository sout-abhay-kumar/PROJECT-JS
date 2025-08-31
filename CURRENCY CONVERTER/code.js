const currencies = {
  EUR: "Euro",
  USD: "US Dollar",
  JPY: "Japanese Yen",
  BGN: "Bulgarian Lev",
  CZK: "Czech Republic Koruna",
  DKK: "Danish Krone",
  GBP: "British Pound Sterling",
  HUF: "Hungarian Forint",
  PLN: "Polish Zloty",
  RON: "Romanian Leu",
  SEK: "Swedish Krona",
  CHF: "Swiss Franc",
  ISK: "Icelandic Króna",
  NOK: "Norwegian Krone",
  HRK: "Croatian Kuna",
  RUB: "Russian Ruble",
  TRY: "Turkish Lira",
  AUD: "Australian Dollar",
  BRL: "Brazilian Real",
  CAD: "Canadian Dollar",
  CNY: "Chinese Yuan",
  HKD: "Hong Kong Dollar",
  IDR: "Indonesian Rupiah",
  ILS: "Israeli New Sheqel",
  INR: "Indian Rupee",
  KRW: "South Korean Won",
  MXN: "Mexican Peso",
  MYR: "Malaysian Ringgit",
  NZD: "New Zealand Dollar",
  PHP: "Philippine Peso",
  SGD: "Singapore Dollar",
  THB: "Thai Baht",
  ZAR: "South African Rand",
};

const fromCurrencySelect = document.getElementById("fromCurrency");
const toCurrencySelect = document.getElementById("toCurrency");

// Step 3: Populate dropdown
for (const [code, name] of Object.entries(currencies)) {
  const option = document.createElement("option");
  option.value = code;
  option.textContent = `${code} - ${name}`;
  fromCurrencySelect.appendChild(option);
}

for (const [code, name] of Object.entries(currencies)) {
  const option = document.createElement("option");
  option.value = code;
  option.textContent = `${code} - ${name}`;
  toCurrencySelect.appendChild(option);
}