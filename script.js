const dobInput = document.getElementById("dob");
const result = document.getElementById("result");
const extraInfo = document.getElementById("extraInfo");
const historyList = document.getElementById("history");
const themeToggle = document.getElementById("themeToggle");

dobInput.addEventListener("input", calculateAge);
themeToggle.addEventListener("click", toggleTheme);

loadHistory();

function calculateAge() {
    const dobValue = dobInput.value;
    if (!dobValue) return;

    const birthDate = new Date(dobValue);
    const today = new Date();

    if (birthDate > today) {
        result.innerHTML = "⚠ Future date not allowed";
        return;
    }

    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    if (days < 0) {
        months--;
        const lastMonth = new Date(today.getFullYear(), today.getMonth(), 0);
        days += lastMonth.getDate();
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    const diffTime = today - birthDate;
    const totalDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    const totalHours = Math.floor(diffTime / (1000 * 60 * 60));

    const nextBirthday = new Date(today.getFullYear(), birthDate.getMonth(), birthDate.getDate());
    if (nextBirthday < today) {
        nextBirthday.setFullYear(today.getFullYear() + 1);
    }

    const daysToBirthday = Math.ceil((nextBirthday - today) / (1000 * 60 * 60 * 24));

    result.innerHTML = `🎉 ${years} Years, ${months} Months, ${days} Days`;

    extraInfo.innerHTML = `
        📅 Total Days Lived: ${totalDays} <br>
        ⏰ Total Hours Lived: ${totalHours} <br>
        🎂 Days Until Next Birthday: ${daysToBirthday}
    `;

    saveHistory(dobValue);
}

function toggleTheme() {
    document.body.classList.toggle("dark");
    themeToggle.innerText =
        document.body.classList.contains("dark")
            ? "☀ Light Mode"
            : "🌙 Dark Mode";
}

function saveHistory(date) {
    let history = JSON.parse(localStorage.getItem("ageHistory")) || [];

    if (!history.includes(date)) {
        history.push(date);
        localStorage.setItem("ageHistory", JSON.stringify(history));
        loadHistory();
    }
}

function loadHistory() {
    let history = JSON.parse(localStorage.getItem("ageHistory")) || [];
    historyList.innerHTML = "";
    history.forEach(date => {
        const li = document.createElement("li");
        li.textContent = date;
        historyList.appendChild(li);
    });
}