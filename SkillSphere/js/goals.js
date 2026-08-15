/* ========================================
   LEARNING GOALS
======================================== */

if (document.getElementById("goalForm")) {
  const currentUser = getCurrentUser();

  if (!currentUser) {
    window.location.href = "login.html";
  }

  currentUser.goals = currentUser.goals || [];

  /* Save User */

  function saveGoalChanges() {
    setCurrentUser(currentUser);

    const users = getUsers();

    const index = users.findIndex((user) => user.id === currentUser.id);

    if (index !== -1) {
      users[index] = currentUser;

      saveUsers(users);
    }
  }

  /* Display Goals */

  function displayGoals() {
    const list = document.getElementById("goalsList");

    const count = document.getElementById("goalCount");

    list.innerHTML = "";

    count.textContent = `${currentUser.goals.length} Goal${
      currentUser.goals.length === 1 ? "" : "s"
    }`;

    if (currentUser.goals.length === 0) {
      list.innerHTML = `
                <div class="no-goals">

                    No learning goals yet.
                    Create your first goal above!

                </div>
            `;

      return;
    }

    currentUser.goals.forEach((goal, index) => {
      list.innerHTML += `

                    <div class="goal-card">

                        <div class="goal-card-header">

                            <div>

                                <h3>
                                    ${goal.title}
                                </h3>

                                <span class="goal-date">

                                    Target:
                                    ${goal.date}

                                </span>

                            </div>

                            <span class="goal-progress-text">

                                ${goal.progress}%

                            </span>

                        </div>


                        <div class="goal-progress-bar">

                            <div
                                class="goal-progress-fill"
                                style="width:${goal.progress}%">
                            </div>

                        </div>


                        <div class="goal-actions">

                            <div class="progress-buttons">

                                <button
                                    onclick="changeGoalProgress(${index}, -10)">
                                    −10
                                </button>

                                <button
                                    onclick="changeGoalProgress(${index}, 10)">
                                    +10
                                </button>

                            </div>


                            <button
                                onclick="deleteGoal(${index})">

                                Delete

                            </button>

                        </div>

                    </div>

                `;
    });
  }

  /* Add Goal */

  document
    .getElementById("goalForm")
    .addEventListener("submit", function (event) {
      event.preventDefault();

      const title = document.getElementById("goalTitle").value.trim();

      const date = document.getElementById("goalDate").value;

      if (!title || !date) {
        return;
      }

      currentUser.goals.push({
        title: title,

        date: date,

        progress: 0,
      });

      saveGoalChanges();

      addActivity("goal", `Created a new learning goal: ${title}`);

      displayGoals();

      document.getElementById("goalForm").reset();
    });

  /* Change Progress */

  window.changeGoalProgress = function (index, amount) {
    let progress = currentUser.goals[index].progress;

    progress += amount;

    if (progress < 0) {
      progress = 0;
    }

    if (progress > 100) {
      progress = 100;
    }

    currentUser.goals[index].progress = progress;

    saveGoalChanges();

    addActivity(
      "progress",
      `Updated "${currentUser.goals[index].title}" to ${progress}%`,
    );

    displayGoals();
  };

  /* Delete Goal */

  window.deleteGoal = function (index) {
    const confirmed = confirm("Delete this learning goal?");

    if (!confirmed) {
      return;
    }

    const deletedGoal = currentUser.goals[index];

    currentUser.goals.splice(index, 1);

    saveGoalChanges();

    addActivity("delete", `Deleted learning goal: ${deletedGoal.title}`);

    displayGoals();
  };

  /* Initial Load */

  displayGoals();
}
