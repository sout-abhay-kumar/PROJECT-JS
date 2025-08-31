const btn = document.getElementById("convert");

btn.addEventListener("click", async function () {
  const from = document.getElementById("fromCurrency").value;
  const to = document.getElementById("toCurrency").value;
  const amount = document.getElementById("amount").value;

  try {
    const URL =
      "https://api.freecurrencyapi.com/v1/latest?apikey=fca_live_78JyggsGayqc560lHrm9tp1HXrhgkDJW3lSABWFw";

    const response = await fetch(URL);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();

    const rate = data.data;
    const fromRate = rate[from];
    const toRate = rate[to];
    const currencyRate = (toRate / fromRate) * amount;
    document.getElementById("value").textContent = currencyRate;
  } catch (error) {
    console.error("Something went wrong:", error.message);
  }
});
