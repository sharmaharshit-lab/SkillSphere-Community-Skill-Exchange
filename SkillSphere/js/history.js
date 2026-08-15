/* ========================================
   HISTORY PAGE
======================================== */

if (document.getElementById("historyList")) {

    const currentUser = getCurrentUser();


    if (!currentUser) {

        window.location.href =
            "login.html";

    }


    const historyList =
        document.getElementById(
            "historyList"
        );


    const activityCount =
        document.getElementById(
            "activityCount"
        );


    const activities =
        getActivities();


    activityCount.textContent =
        `${activities.length} ${
            activities.length === 1
                ? "Activity"
                : "Activities"
        }`;


    if (activities.length === 0) {

        historyList.innerHTML = `

            <div class="no-history">

                <p>
                    No learning activities yet.
                </p>

                <p>
                    Start creating goals
                    to build your history.
                </p>

            </div>

        `;

    } else {

        activities.forEach(activity => {

            let icon = "📌";


            if (activity.type === "goal") {

                icon = "🎯";

            }

            else if (activity.type === "progress") {

                icon = "📈";

            }

            else if (activity.type === "delete") {

                icon = "🗑️";

            }


            const date =
                new Date(
                    activity.date
                ).toLocaleString(
                    "en-IN",
                    {
                        dateStyle: "medium",
                        timeStyle: "short"
                    }
                );


            historyList.innerHTML += `

                <div class="history-item">

                    <div class="history-icon">

                        ${icon}

                    </div>


                    <div class="history-content">

                        <strong>
                            ${activity.message}
                        </strong>

                        <span>
                            ${date}
                        </span>

                    </div>

                </div>

            `;

        });

    }

}