const form = document.querySelector("[data-mortgage-form]");
const monthlyPayment = document.querySelector("[data-monthly-payment]");
const totalInterest = document.querySelector("[data-total-interest]");
const totalPaid = document.querySelector("[data-total-paid]");
const paymentCount = document.querySelector("[data-payment-count]");

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

function calculateMortgage() {
  const data = new FormData(form);
  const principal = Number(data.get("principal"));
  const years = Number(data.get("years"));
  const annualRate = Number(data.get("rate"));
  const months = years * 12;
  const monthlyRate = annualRate / 100 / 12;

  if (!principal || !years || annualRate < 0) {
    return;
  }

  const payment =
    monthlyRate === 0
      ? principal / months
      : principal * (monthlyRate * (1 + monthlyRate) ** months) / ((1 + monthlyRate) ** months - 1);

  const paid = payment * months;
  const interest = paid - principal;

  monthlyPayment.textContent = currency.format(payment);
  totalInterest.textContent = currency.format(interest);
  totalPaid.textContent = currency.format(paid);
  paymentCount.textContent = months.toLocaleString("en-US");
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  calculateMortgage();
});

form.addEventListener("input", calculateMortgage);
calculateMortgage();
