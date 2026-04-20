let activities = JSON.parse(localStorage.getItem("activities")) || [];
let totalCalories = 0;

function loadData() {
    let list = document.getElementById("list");
    list.innerHTML = "";
    totalCalories = 0;

    activities.forEach((item, index) => {
        totalCalories += item.calories;

        let li = document.createElement("li");
        li.innerHTML = `
            ${item.activity} (${item.date}) - ${item.calories} cal
            <span class="delete" onclick="removeActivity(${index})">❌</span>
        `;
        list.appendChild(li);
    });

    updateUI();
}

function addActivity() {
    let activity = document.getElementById("activity").value;
    let calories = document.getElementById("calories").value;
    let date = document.getElementById("date").value;

    if (!activity || !calories || !date) {
        alert("Fill all fields!");
        return;
    }

    activities.push({
        activity,
        calories: Number(calories),
        date
    });

    localStorage.setItem("activities", JSON.stringify(activities));
    loadData();

    document.getElementById("activity").value = "";
    document.getElementById("calories").value = "";
}

function removeActivity(index) {
    activities.splice(index, 1);
    localStorage.setItem("activities", JSON.stringify(activities));
    loadData();
}

function updateUI() {
    document.getElementById("total").innerText = totalCalories;

    let goal = 2000; // daily goal
    let percent = (totalCalories / goal) * 100;
    document.getElementById("progress").style.width =
        Math.min(percent, 100) + "%";
}

function toggleDark() {
    document.body.classList.toggle("dark");
}

loadData();