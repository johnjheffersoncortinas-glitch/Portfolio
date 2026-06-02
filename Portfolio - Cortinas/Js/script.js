// =========================

// VARIABLES & DATA TYPES

// =========================

let userName = "Jhefferson"; // string

let age = 18; // number

let isStudent = true; // boolean

let hobbies = ["Reading", "Gaming", "Coding"]; // array

console.log(userName);

console.log(age);

console.log(isStudent);

console.log(hobbies);

// =========================

// OBJECTS / ARRAY OF OBJECTS

// =========================

const projects = [

    {

        id: 1,

        title: "Portfolio Website",

        language: "HTML/CSS/JS"

    },

    {

        id: 2,

        title: "Bookkeeping System",

        language: "JavaScript"

    },

    {

        id: 3,

        title: "Student Record App",

        language: "Python"

    }

];

console.log(projects);

// =========================

// LOOPS

// =========================

projects.forEach(function(project) {

    console.log(project.title);

});

for(let i = 0; i < hobbies.length; i++) {

    console.log(hobbies[i]);

}

// =========================

// FUNCTIONS

// =========================

function greetUser(name) {

    return `Welcome to the portfolio, ${name}!`;

}

console.log(greetUser(userName));

// =========================

// STRING METHODS

// =========================

let course = "information technology";

console.log(course.toUpperCase());

console.log(course.includes("technology"));

console.log(course.charAt(0));

// =========================

// DOM MANIPULATION

// =========================

const heading = document.querySelector(".home-content h1");

heading.innerHTML = `Hi, I'm <span>${userName}</span>`;

// =========================

// EVENT LISTENERS

// =========================

const hireBtn = document.querySelector(".btn");

hireBtn.addEventListener("click", function() {

    alert("Thanks for checking out my portfolio!");

});

// =========================

// CONDITIONAL STATEMENTS

// =========================

if(isStudent) {

    console.log("User is currently studying.");

} else {

    console.log("User is not a student.");

}

// =========================

// LINEAR SEARCH ALGORITHM

// =========================

const skills = [

    "HTML",

    "CSS",

    "JavaScript",

    "Python",

    "Bookkeeping"

];

function linearSearch(arr, target) {

    for(let i = 0; i < arr.length; i++) {

        if(arr[i].toLowerCase() === target.toLowerCase()) {

            return i;

        }

    }

    return -1;

}

const searchBtn = document.getElementById("searchBtn");

const skillInput = document.getElementById("skillInput");

const searchResult = document.getElementById("searchResult");

searchBtn.addEventListener("click", function() {

    let userSkill = skillInput.value.trim();

    if(userSkill === "") {

        searchResult.textContent = "Please enter a skill.";

        return;

    }

    let result = linearSearch(skills, userSkill);

    if(result !== -1) {

        searchResult.textContent = `${userSkill} is one of my skills.`;

    } else {

        searchResult.textContent = `${userSkill} is not currently listed.`;

    }

});

// =========================

// EVENT-DRIVEN PROGRAMMING

// preventDefault FORM

// =========================

const form = document.getElementById("contact-form");

form.addEventListener("submit", function(event) {

    // Prevent page refresh

    event.preventDefault();

    // =========================

    // ERROR HANDLING / VALIDATION

    // =========================

    try {

        const fullName = document.getElementById("fullName").value.trim();

        const email = document.getElementById("email").value.trim();

        const phone = document.getElementById("phone").value.trim();

        const subject = document.getElementById("subject").value.trim();

        const message = document.getElementById("message").value.trim();

        if(fullName === "" || email === "" || message === "") {

            throw "Please fill in all required fields.";

        }

        if(!email.includes("@")) {

            throw "Please enter a valid email.";

        }

        alert("Please fill in form before submitting.");

            

        if(fullName !== "" && email !== "" && message !== "") {

            alert("Message sent successfully!");

        }

        console.log({

            fullName,

            email,

            phone,

            subject,

            message

        });

        form.reset();

    } catch(error) {

        alert(error);

    }

});
