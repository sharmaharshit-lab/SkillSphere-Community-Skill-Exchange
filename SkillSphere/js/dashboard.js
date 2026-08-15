"use strict";

/*==========================
Dashboard
==========================*/

const currentUser = getCurrentUser();

if (!currentUser) {

    window.location.href = "login.html";

}

/* Greeting */

const hour = new Date().getHours();

let greeting = "Good Evening";

if (hour < 12) {

    greeting = "Good Morning";

} else if (hour < 18) {

    greeting = "Good Afternoon";

}

document.getElementById("greeting").textContent =
`${greeting}, ${currentUser.name} 👋`;

document.getElementById("userName").textContent =
currentUser.name;

/* Avatar */

document.querySelector(".avatar").textContent =
currentUser.name.charAt(0).toUpperCase();

/* Date */

const options = {

weekday:"long",

day:"numeric",

month:"long",

year:"numeric"

};

document.getElementById("todayDate").textContent =
new Date().toLocaleDateString("en-IN",options);

/* Logout */

document
.getElementById("logoutBtn")
.addEventListener("click",()=>{

logout();

window.location.href="login.html";

});

/*=========================================
Dashboard Statistics
=========================================*/

const stats = {

teach: currentUser.teachSkills?.length || 0,

learn: currentUser.learnSkills?.length || 0,

goals: currentUser.goals?.length || 0,

streak: 0

};

animateCounter("skillsTeachCount",stats.teach);

animateCounter("skillsLearnCount",stats.learn);

animateCounter("goalCount",stats.goals);

animateCounter("streakCount",stats.streak);

function animateCounter(id,target){

const element=document.getElementById(id);

let count=0;

const speed=25;

const timer=setInterval(()=>{

if(count>=target){

clearInterval(timer);

element.textContent=target;

return;

}

count++;

element.textContent=count;

},speed);

}

/*==================================*
 * Learning Progress
 *==================================*/

const progressContainer =
    document.getElementById("goalProgressList");

const progressGoals =
    getLearningProgress();


if (progressGoals.length === 0) {

    progressContainer.innerHTML = `

        <div class="no-goals">

            <p>
                You don't have any learning goals yet.
            </p>

            <a href="goals.html">
                Create your first goal →
            </a>

        </div>

    `;

} else {

    progressGoals.forEach(goal => {

        progressContainer.innerHTML += `

            <div class="goal-item">

                <div class="goal-header">

                    <div>

                        <strong>
                            ${goal.title}
                        </strong>

                        ${
                            goal.date
                            ? `<small>
                                Target: ${goal.date}
                               </small>`
                            : ""
                        }

                    </div>

                    <span>
                        ${goal.progress}%
                    </span>

                </div>


                <div class="progress-bar">

                    <div
                        class="progress-fill"
                        data-progress="${goal.progress}">
                    </div>

                </div>

            </div>

        `;

    });

}

/* Animate Progress */

setTimeout(()=>{

document
.querySelectorAll(".progress-fill")
.forEach(bar=>{

bar.style.width=
bar.dataset.progress+"%";

});

},300);

/*========================================
Recommended Partners
========================================*/

const partnerContainer =
    document.getElementById("partnerList");

const recommendedPartners =
    getRecommendedPartners(currentUser);

recommendedPartners.forEach(partner => {

    partnerContainer.innerHTML += `

        <div class="partner-card">

            <div class="partner-avatar">
                ${partner.avatar}
            </div>

            <div class="partner-info">

                <h3>${partner.name}</h3>

                <p>
                    Teaches ${partner.teaches}
                </p>

                <div class="partner-skills">

                    ${partner.skills
                        .map(skill =>
                            `<span>${skill}</span>`
                        )
                        .join("")}

                </div>

            </div>

            <div class="match-score">

                <strong>${partner.match}%</strong>

                <span>Match</span>

            </div>

        </div>

    `;

});

/*========================================*
 * Recent Activities
 *========================================*/

const activityContainer =
    document.getElementById("activityList");


const recentActivities =
    getActivities().slice(0, 5);


if (recentActivities.length === 0) {

    activityContainer.innerHTML = `

        <div class="no-activities">

            No recent activities yet.

        </div>

    `;

} else {

    recentActivities.forEach(activity => {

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
            ).toLocaleDateString(
                "en-IN",
                {
                    day: "numeric",
                    month: "short"
                }
            );


        activityContainer.innerHTML += `

            <div class="activity-item">

                <div class="activity-icon">

                    ${icon}

                </div>

                <div class="activity-content">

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

/*========================================*
*Mobile Sidebar*
*========================================*/

const sidebarToggle =
    document.getElementById("sidebarToggle");

const sidebar =
    document.querySelector(".sidebar");


if (sidebarToggle && sidebar) {

    sidebarToggle.addEventListener("click", () => {

        sidebar.classList.toggle("active");

        const isOpen =
            sidebar.classList.contains("active");

        sidebarToggle.setAttribute(
            "aria-expanded",
            isOpen
        );

    });


    /* Close sidebar after clicking a link */

    sidebar.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            sidebar.classList.remove("active");

            sidebarToggle.setAttribute(
                "aria-expanded",
                "false"
            );

        });

    });

}