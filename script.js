
// PLS DRINK 💗
// Daily hydration tracker

const dailyGoalDefault = 2000;

let dailyGoal = Number(localStorage.getItem("dailyGoal")) || dailyGoalDefault;

const today = new Date().toDateString();

let savedData = JSON.parse(localStorage.getItem("waterData")) || {};

let amount = savedData.date === today ? savedData.amount : 0;

let history = savedData.date === today ? savedData.history || [] : [];

let reminderTimer = null;


// DISPLAY DATE

document.getElementById("today").textContent =
    new Date().toDateString();

document.getElementById("goal").textContent = dailyGoal;

document.getElementById("goalInput").value = dailyGoal;


// SAVE DATA

function saveProgress() {

    const waterData = {
        date: today,
        amount: amount,
        history: history
    };

    localStorage.setItem(
        "waterData",
        JSON.stringify(waterData)
    );

}


// ADD WATER

function addWater(ml) {

    if (!Number.isFinite(ml) || ml <= 0) {
        alert("Please enter a valid amount.");
        return;
    }

    amount += ml;

    history.unshift({
        amount: ml,
        time: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit"
        })
    });

    saveProgress();

    updateProgress();

    displayHistory();

}


// CUSTOM WATER

function addCustomWater() {

    const input = document.getElementById("customAmount");

    const ml = Number(input.value);

    if (!Number.isInteger(ml) || ml <= 0 || ml > 2000) {
        alert("Please enter an amount between 1 and 2000 ml.");
        return;
    }

    addWater(ml);

    input.value = "";

}


// UPDATE PROGRESS

function updateProgress() {

    document.getElementById("amount").textContent = amount;

    const percentage = Math.round(
        (amount / dailyGoal) * 100
    );

    document.getElementById("percentage").textContent =
        percentage + "% completed";

    const progressWidth = Math.min(percentage, 100);

    document.getElementById("progress").style.width =
        progressWidth + "%";

    const remaining = Math.max(dailyGoal - amount, 0);

    document.getElementById("remaining").textContent =
        remaining > 0
            ? remaining + " ml left to reach your goal!"
            : "Daily goal reached! Great job! 💗";

    const message = document.getElementById("message");

    if (percentage >= 100) {
        message.textContent = "You reached your daily goal! 🎉";
    } else if (percentage >= 50) {
        message.textContent = "You're doing amazing! Keep going! 🌸";
    } else {
        message.textContent = "Little sips make a big difference! 💧";
    }

}


// DISPLAY HISTORY

function displayHistory() {

    const historyContainer = document.getElementById("history");

    if (history.length === 0) {
        historyContainer.innerHTML =
            '<p class="empty">No water recorded yet.</p>';

        return;
    }

    historyContainer.innerHTML = "";

    history.forEach(item => {

        const entry = document.createElement("div");

        entry.className = "history-item";

        const time = document.createElement("span");
        time.textContent = "💧 " + item.time;

        const quantity = document.createElement("strong");
        quantity.textContent = "+" + item.amount + " ml";

        entry.append(time, quantity);

        historyContainer.appendChild(entry);

    });

}


// CHANGE DAILY GOAL

function changeGoal() {

    const newGoal = Number(
        document.getElementById("goalInput").value
    );

    if (!Number.isInteger(newGoal) || newGoal < 250 || newGoal > 10000) {
        alert("Please enter a goal between 250 and 10000 ml.");
        return;
    }

    dailyGoal = newGoal;

    localStorage.setItem("dailyGoal", dailyGoal);

    document.getElementById("goal").textContent = dailyGoal;

    updateProgress();

    alert("Your daily goal has been updated! 💗");

}


// RESET PROGRESS

function resetProgress() {

    const confirmReset = confirm(
        "Are you sure you want to reset today's water progress?"
    );

    if (!confirmReset) return;

    amount = 0;

    history = [];

    saveProgress();

    updateProgress();

    displayHistory();

}


// SETTINGS BUTTON

function showSettings() {

    document.getElementById("settings").scrollIntoView({
        behavior: "smooth"
    });

}


// REMINDERS

function enableReminders() {

    const enabled =
        document.getElementById("reminderToggle").checked;

    const interval = Number(
        document.getElementById("interval").value
    );

    const status = document.getElementById("reminderStatus");

    localStorage.setItem("remindersEnabled", enabled);

    localStorage.setItem("reminderInterval", interval);

    if (reminderTimer) {
        clearInterval(reminderTimer);
        reminderTimer = null;
    }

    if (!enabled) {

        status.textContent = "Reminders are turned off.";

        return;

    }

    if (!("Notification" in window)) {

        status.textContent =
            "Your browser does not support notifications.";

        return;

    }

    Notification.requestPermission().then(permission => {

        if (permission !== "granted") {

            status.textContent =
                "Please allow notifications in your browser settings.";

            return;

        }

        startReminders(interval);

        status.textContent =
            "Reminders enabled! We'll remind you every " +
            interval + " minutes. 💧";

    });

}


// START REMINDERS

function startReminders(interval) {

    if (reminderTimer) {
        clearInterval(reminderTimer);
    }

    reminderTimer = setInterval(() => {

        if (document.visibilityState === "visible") {

            new Notification("PLS DRINK 💧", {
                body: "Hey lovely! Don't forget to drink some water. 💗"
            });

        }

    }, interval * 60 * 1000);

}


// LOAD REMINDER SETTINGS

function loadReminderSettings() {

    const enabled =
        localStorage.getItem("remindersEnabled") === "true";

    const interval =
        Number(localStorage.getItem("reminderInterval")) || 60;

    document.getElementById("reminderToggle").checked = enabled;

    document.getElementById("interval").value = interval;

    if (enabled) {

        document.getElementById("reminderStatus").textContent =
            "Reminder preference saved. Enable notifications to start reminders.";

    }

}


// INITIALIZE APP

updateProgress();

displayHistory();

loadReminderSettings();