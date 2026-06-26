const amount = document.getElementById("amount");
const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");
const convertBtn = document.getElementById("convertBtn");
const result = document.getElementById("result");

convertBtn.addEventListener("click", convertCurrency);

async function convertCurrency() {

    if (amount.value === "" || amount.value <= 0) {
        result.innerHTML = "Please enter a valid amount.";
        return;
    }

    const from = fromCurrency.value;
    const to = toCurrency.value;
    const value = amount.value;

    const url = `https://open.er-api.com/v6/latest/${from}`;

    try {

        const response = await fetch(url);

        const data = await response.json();

        const rate = data.rates[to];

        const convertedAmount = (value * rate).toFixed(2);

        result.innerHTML =
            `${value} ${from} = ${convertedAmount} ${to}`;

    }

    catch(error){

        result.innerHTML =
        "Unable to fetch exchange rates. Please try again.";

    }

}