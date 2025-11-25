/* ============================================================
   SAVINGS CALCULATOR
============================================================ */
function calculateSavings() {
    let income = parseFloat(document.getElementById("income").value);
    let expenses = parseFloat(document.getElementById("expenses").value);
    let goal = parseFloat(document.getElementById("goal").value);
    let resultBox = document.getElementById("result");

    if (!income || !expenses || !goal) {
        resultBox.innerHTML = `<span style="color: red; font-weight: 600;">
            ⚠ Please fill in all fields.
        </span>`;
        return;
    }

    let monthlySave = income - expenses;

    // Update budget summary live
    updateBudgetSummary(income, expenses, monthlySave);

    if (monthlySave <= 0) {
        resultBox.innerHTML = `
            <span style="color: red; font-weight: bold;">
            🚫 You cannot save anything with your current expenses.
            </span>
        `;
        return;
    }

    let monthsNeeded = Math.ceil(goal / monthlySave);

    resultBox.innerHTML = `
        💰 You can save <b>KSH ${monthlySave}</b> per month.<br>
        🎯 You will reach your goal in <b>${monthsNeeded} months</b>.
    `;
}


/* ============================================================
   BUDGET SUMMARY - Auto Update
============================================================ */
function updateBudgetSummary(income, expenses, balance) {
    animateValue("sumIncome", income);
    animateValue("sumExpense", expenses);
    animateValue("sumBalance", balance);
}

/* Smooth number animation */
function animateValue(id, newValue) {
    const element = document.getElementById(id);
    let currentValue = parseFloat(element.innerText) || 0;
    let duration = 500;
    let stepTime = 20;
    let steps = duration / stepTime;
    let increment = (newValue - currentValue) / steps;

    let step = 0;
    let interval = setInterval(() => {
        step++;
        currentValue += increment;
        element.innerText = Math.round(currentValue);

        if (step >= steps) {
            clearInterval(interval);
            element.innerText = newValue;
        }
    }, stepTime);
}


/* ============================================================
   DAILY FINANCIAL TIPS (Animated)
============================================================ */
const tips = [
    "💡 Save at least 20% of your income.",
    "📌 Avoid high-interest loans whenever possible.",
    "📊 Track your expenses daily.",
    "🛡 Create an emergency fund (3–6 months of expenses).",
    "⚖ Live below your means.",
    "📝 Write down all your expenses for better control.",
    "📥 Automate your savings every month.",
    "🏦 Don’t depend on loans for basic expenses.",
];

function showDailyTip() {
    let tipBox = document.getElementById("tip");
    let randomTip = tips[Math.floor(Math.random() * tips.length)];

    tipBox.style.opacity = 0;

    setTimeout(() => {
        tipBox.innerHTML = randomTip;
        tipBox.style.opacity = 1;
    }, 300);
}

showDailyTip();


/* ============================================================
   REFRESH TIP EVERY 10 SECONDS
============================================================ */
setInterval(showDailyTip, 10000);
