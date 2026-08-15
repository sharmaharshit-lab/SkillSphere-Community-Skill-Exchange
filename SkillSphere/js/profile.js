"use strict";

/* ========================================
   PROFILE PAGE
======================================== */

const currentUser = getCurrentUser();


/* Protect Page */

if (!currentUser) {

    window.location.href = "login.html";

}


/* ========================================
   Elements
======================================== */

const profileName =
    document.getElementById("profileName");

const profileEmail =
    document.getElementById("profileEmail");

const profileAvatar =
    document.getElementById("profileAvatar");

const profileForm =
    document.getElementById("profileForm");


/* ========================================
   Display Basic Information
======================================== */

profileName.textContent =
    currentUser.name;

profileEmail.textContent =
    currentUser.email;

profileAvatar.textContent =
    currentUser.name
        .charAt(0)
        .toUpperCase();


/* ========================================
   Load Saved Profile
======================================== */

document.getElementById(
    "profileFullName"
).value =
    currentUser.name || "";


document.getElementById(
    "profileEmailInput"
).value =
    currentUser.email || "";


document.getElementById(
    "college"
).value =
    currentUser.college || "";


document.getElementById(
    "course"
).value =
    currentUser.course || "";


document.getElementById(
    "bio"
).value =
    currentUser.bio || "";


document.getElementById(
    "interests"
).value =
    currentUser.interests
        ? currentUser.interests.join(", ")
        : "";


/* ========================================
   Save Profile
======================================== */

profileForm.addEventListener(
    "submit",
    function(event) {

        event.preventDefault();


        const name =
            document
                .getElementById(
                    "profileFullName"
                )
                .value
                .trim();


        const college =
            document
                .getElementById("college")
                .value
                .trim();


        const course =
            document
                .getElementById("course")
                .value
                .trim();


        const bio =
            document
                .getElementById("bio")
                .value
                .trim();


        const interests =
            document
                .getElementById("interests")
                .value
                .split(",")
                .map(item => item.trim())
                .filter(item => item !== "");


        /* Update User */

        currentUser.name =
            name;

        currentUser.college =
            college;

        currentUser.course =
            course;

        currentUser.bio =
            bio;

        currentUser.interests =
            interests;


        /* Save Current User */

        setCurrentUser(
            currentUser
        );


        /* Update Users Database */

        const users =
            getUsers();


        const userIndex =
            users.findIndex(
                user =>
                    user.id ===
                    currentUser.id
            );


        if (userIndex !== -1) {

            users[userIndex] =
                currentUser;

            saveUsers(users);

        }


        /* Update UI */

        profileName.textContent =
            currentUser.name;


        profileAvatar.textContent =
            currentUser.name
                .charAt(0)
                .toUpperCase();


        /* Success Message */

        const message =
            document.getElementById(
                "profileMessage"
            );


        message.textContent =
            "Profile updated successfully!";


        setTimeout(() => {

            message.textContent = "";

        }, 3000);

    }
);