function calculateInterest(principal, rate, time) {
  const p = Number(principal);
  const r = Number(rate);
  const t = Number(time);
  if (![p, r, t].every(Number.isFinite) || p < 0 || r < 0 || t < 0) {
    throw new Error("Please enter valid non-negative numbers.");
  }
  return (p * r * t) / 100;
}

if (typeof document !== "undefined") {
  const form = document.getElementById("interest-form");
  const principalInput = document.getElementById("principal");
  const rateInput = document.getElementById("rate");
  const timeInput = document.getElementById("time");
  const interestOutput = document.getElementById("interest-output");
  const totalOutput = document.getElementById("total-output");

  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      // Convert input strings to numbers before calculating.
      const principal = Number(principalInput.value);
      const rate = Number(rateInput.value);
      const time = Number(timeInput.value);
      try {
        const interest = calculateInterest(principal, rate, time);
        interestOutput.textContent = `Simple interest: ${interest.toFixed(2)}`;
        totalOutput.textContent = `Total amount: ${(principal + interest).toFixed(2)}`;
      } catch (error) {
        interestOutput.textContent = error.message;
        totalOutput.textContent = "";
      }
    });
  }
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { calculateInterest };
}
