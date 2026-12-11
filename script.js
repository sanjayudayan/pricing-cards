// Prices live in data-monthly / data-yearly attributes in the HTML,
// so the numbers are never repeated in this script.
var monthlyBtn = document.getElementById("monthly");
var yearlyBtn = document.getElementById("yearly");
var prices = document.querySelectorAll(".price");
var units = document.querySelectorAll(".unit");

function setPeriod(period) {
  prices.forEach(function (el) {
    el.textContent = Number(el.dataset[period]).toLocaleString("en-IN");
  });
  units.forEach(function (el) {
    el.textContent = period === "monthly" ? "per month" : "per year";
  });
  [monthlyBtn, yearlyBtn].forEach(function (btn) {
    var isActive = btn.id === period;
    btn.setAttribute("aria-pressed", String(isActive));
    btn.classList.toggle("active", isActive);
  });
}

monthlyBtn.addEventListener("click", function () { setPeriod("monthly"); });
yearlyBtn.addEventListener("click", function () { setPeriod("yearly"); });
setPeriod("monthly");
