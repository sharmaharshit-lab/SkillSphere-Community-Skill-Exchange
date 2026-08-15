"use strict";

/* =========================

Utility Functions

========================= */

const $ = (selector) => document.querySelector(selector);

const $$ = (selector) => document.querySelectorAll(selector);

const createElement = (tag, className = "") => {
    const element = document.createElement(tag);

    if (className) {

        element.className = className;

    }

    return element;
};

const scrollToSection = (selector) => {

    const section = $(selector);

    if (section) {

        section.scrollIntoView({

            behavior: "smooth"

        });

    }

};

/*==============================
 LocalStorage Helper Functions
==============================*/

// Get all users
function getUsers() {
    return JSON.parse(localStorage.getItem("users")) || [];
}

// Save all users
function saveUsers(users) {
    localStorage.setItem("users", JSON.stringify(users));
}

// Get logged-in user
function getCurrentUser() {
    return JSON.parse(localStorage.getItem("currentUser"));
}

// Save logged-in user
function setCurrentUser(user) {
    localStorage.setItem("currentUser", JSON.stringify(user));
}

// Logout
function logout() {
    localStorage.removeItem("currentUser");
}

/* ========================================
   Learning Activity History
======================================== */

function getActivities() {

    const currentUser = getCurrentUser();

    if (!currentUser) {

        return [];

    }

    return currentUser.activities || [];

}


function addActivity(type, message) {

    const currentUser = getCurrentUser();

    if (!currentUser) {

        return;

    }


    currentUser.activities =
        currentUser.activities || [];


    currentUser.activities.unshift({

        type: type,

        message: message,

        date: new Date().toISOString()

    });


    /* Keep only the latest 20 activities */

    currentUser.activities =
        currentUser.activities.slice(0, 20);


    setCurrentUser(currentUser);


    const users = getUsers();

    const index =
        users.findIndex(
            user =>
                user.id === currentUser.id
        );


    if (index !== -1) {

        users[index] = currentUser;

        saveUsers(users);

    }

}