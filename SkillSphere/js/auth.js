"use strict";

document.addEventListener("DOMContentLoaded", () => {

    //----------------------------------
// Already Logged In
//----------------------------------

const currentUser=getCurrentUser();

if(currentUser && location.pathname.includes("login.html")){

window.location.href="dashboard.html";

}

   //----------------------------------
// Login
//----------------------------------

const loginForm=document.getElementById("loginForm");

if(loginForm){

loginForm.addEventListener("submit",(e)=>{

e.preventDefault();

const email=document.getElementById("loginEmail").value.trim();

const password=document.getElementById("loginPassword").value;

const users=getUsers();

const user=users.find(

u=>u.email===email && u.password===password

);

if(!user){

alert("Invalid email or password.");

return;

}

setCurrentUser(user);

alert("Login Successful!");

window.location.href="dashboard.html";

});

}

    //----------------------------------
// Register User
//----------------------------------

const registerForm = document.getElementById("registerForm");

if(registerForm){

registerForm.addEventListener("submit",(e)=>{

e.preventDefault();

const name=document.getElementById("registerName").value.trim();

const email=document.getElementById("registerEmail").value.trim();

const password=document.getElementById("registerPassword").value;

const confirm=document.getElementById("confirmPassword").value;

if(password!==confirm){

alert("Passwords do not match.");

return;

}

let users=getUsers();

const exists=users.find(user=>user.email===email);

if(exists){

alert("Email already registered.");

return;

}

const newUser={

id:Date.now(),

name,

email,

password,

profile:{},

teachSkills:[],

learnSkills:[],

goals:[],

history:[],

achievements:[],

createdAt:new Date().toLocaleDateString()

};

users.push(newUser);

saveUsers(users);

alert("Registration Successful!");

window.location.href="login.html";

});

}

//--------------------------------------
// DASHBOARD
//--------------------------------------

const welcomeUser = document.getElementById("welcomeUser");

if (welcomeUser) {

    const currentUser = getCurrentUser();

    if (!currentUser) {

        window.location.href = "login.html";

    } else {

        welcomeUser.textContent =
            `Hello, ${currentUser.name}!`;

    }

}

//--------------------------------------
// LOGOUT
//--------------------------------------

const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {

    logoutBtn.addEventListener("click", function () {

        logout();

        window.location.href = "login.html";

    });

}

});