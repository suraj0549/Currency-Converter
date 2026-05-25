const input = document.querySelector('input');
const from = document.querySelector('#from');
const to = document.querySelector('#to');
const arrow = document.querySelector('#arrow');
const convert = document.querySelector('#convert-button');
const result = document.querySelector('#result');
const resultValue = document.querySelector('#resultValue');
const rateInfo = document.querySelector('#rateInfo');

const Exchange_Rates = {
    USD: 1,
    INR: 95.15,
    EURO: 0.86,
    YEN: 158.91,
    POUND: 0.74
};

const currencySymbols = {
    USD: 'USD',
    INR: 'INR',
    EURO: 'EUR',
    YEN: 'JPY',
    POUND: 'GBP'
};

function convert_currency() {
    const amount = parseFloat(input.value)
    const fromCurrency = from.value
    const toCurrency = to.value
    if(isNaN(amount) || amount < 0) {
        resultValue.textContent =
            "Please enter a valid positive amount"
        rateInfo.textContent = ""
        return
    }

    const amountInUSD =
        amount / Exchange_Rates[fromCurrency]

    const convertedAmount =
        amountInUSD * Exchange_Rates[toCurrency]

    const conversionRate =
        Exchange_Rates[toCurrency] /
        Exchange_Rates[fromCurrency]

    resultValue.textContent =
        `${currencySymbols[toCurrency]} ${convertedAmount}`

    rateInfo.textContent =
        `1 ${fromCurrency} = ${conversionRate} ${toCurrency}`

    result.classList.add('show')
}

function Rotate_Arrow(){
    const temp = from.value
    from.value = to.value
    to.value = temp
    convert_currency()
}

convert.addEventListener('click', convert_currency)

arrow.addEventListener('click', Rotate_Arrow)

input.addEventListener('input', convert_currency)