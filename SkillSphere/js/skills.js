"use strict";

/* =====================================
   SKILLS MANAGEMENT
===================================== */

const currentUser = getCurrentUser();

if (!currentUser) {

    window.location.href = "login.html";

}


/* Make sure arrays exist */

currentUser.teachSkills =
    currentUser.teachSkills || [];

currentUser.learnSkills =
    currentUser.learnSkills || [];


/* =====================================
   Save User
===================================== */

function saveUserChanges() {

    setCurrentUser(currentUser);

    const users = getUsers();

    const userIndex =
        users.findIndex(user =>
            user.id === currentUser.id
        );

    if (userIndex !== -1) {

        users[userIndex] = currentUser;

        saveUsers(users);

    }

}


/* =====================================
   Display Skills
===================================== */

function displaySkills() {

    const teachList =
        document.getElementById("teachSkillsList");

    const learnList =
        document.getElementById("learnSkillsList");


    /* Teach Skills */

    teachList.innerHTML = "";

    if (currentUser.teachSkills.length === 0) {

        teachList.innerHTML =
            `<p class="no-skills">
                No teaching skills added yet.
            </p>`;

    } else {

        currentUser.teachSkills.forEach((skill, index) => {

            teachList.innerHTML += `

                <div class="skill-tag">

                    ${skill}

                    <button
                        class="remove-skill"
                        onclick="removeTeachSkill(${index})">

                        ×

                    </button>

                </div>

            `;

        });

    }


    /* Learn Skills */

    learnList.innerHTML = "";

    if (currentUser.learnSkills.length === 0) {

        learnList.innerHTML =
            `<p class="no-skills">
                No learning skills added yet.
            </p>`;

    } else {

        currentUser.learnSkills.forEach((skill, index) => {

            learnList.innerHTML += `

                <div class="skill-tag">

                    ${skill}

                    <button
                        class="remove-skill"
                        onclick="removeLearnSkill(${index})">

                        ×

                    </button>

                </div>

            `;

        });

    }

}


/* =====================================
   Add Teaching Skill
===================================== */

function addTeachSkill() {

    const skill =
        prompt("Enter a skill you can teach:");

    if (!skill || !skill.trim()) {

        return;

    }

    const cleanSkill = skill.trim();


    if (currentUser.teachSkills.includes(cleanSkill)) {

        alert("This skill is already added.");

        return;

    }


    currentUser.teachSkills.push(cleanSkill);

    saveUserChanges();

    displaySkills();

}


/* =====================================
   Add Learning Skill
===================================== */

function addLearnSkill() {

    const skill =
        prompt("Enter a skill you want to learn:");

    if (!skill || !skill.trim()) {

        return;

    }

    const cleanSkill = skill.trim();


    if (currentUser.learnSkills.includes(cleanSkill)) {

        alert("This skill is already added.");

        return;

    }


    currentUser.learnSkills.push(cleanSkill);

    saveUserChanges();

    displaySkills();

}


/* =====================================
   Remove Teaching Skill
===================================== */

function removeTeachSkill(index) {

    currentUser.teachSkills.splice(index, 1);

    saveUserChanges();

    displaySkills();

}


/* =====================================
   Remove Learning Skill
===================================== */

function removeLearnSkill(index) {

    currentUser.learnSkills.splice(index, 1);

    saveUserChanges();

    displaySkills();

}


/* =====================================
   Button Events
===================================== */

document
    .getElementById("addTeachSkillBtn")
    .addEventListener(
        "click",
        addTeachSkill
    );


document
    .getElementById("addLearnSkillBtn")
    .addEventListener(
        "click",
        addLearnSkill
    );


/* Initial Display */

displaySkills();