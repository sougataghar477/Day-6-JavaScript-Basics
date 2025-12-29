
const appName = 'User Role Access';
const form = document.querySelector("#form");
const fields = Array.from(form.children);
let name = "name";
let age = "age";
let role = "role";

  tailwind.config = {
    darkMode: 'class'
  }

const user = [name, age, role];

let config = {
    appName,
    role: '',
    theme: ''
};

const validateName = (name) => {
    // Empty Validation
    if (name === "") {
        return "Name can't be empty";
    } 
    else {
        // Check if its less than 5 characters
        if (name.length < 5) {
            return "Name can't be less than 5 characters";
        }
        else {
            // Check if it has special characters else return nothing
            let hasSpecialChars = /[@#$%^&*()]/.test(name);
            return hasSpecialChars ? "Name can't contain special characters" : null;
        }
    }
};

const validateUserBasedOnAgeandRole = (age, role) => {
    // Check if the input is not a number
    if (Number.isNaN(age)) {
        return {
            name: validateName,
            age: "Please enter a valid number",
            role: ""
        };
    }
    // Input is a number
    else {
        // Check if it admin role
        if (role === "admin") {
            // Check if the admin age is less than 0
            if (age <= 0) {
                return {
                    name: validateName,
                    age: "Please enter a number greater than 0",
                    role: ""
                };
            }
            // Check if the admin age is less than 0 and less than 21
            if (age > 0 && age < 21) {
                return {
                    name: validateName,
                    age: "You must be older than 20",
                    role: "Access Denied"
                };
            }
            // Check if the admin age is less than 101 and greater than 20
            if (age >= 21 && age <= 100) {
                return {
                    name: validateName,
                    age: "",
                    role: "Access Granted"
                };
            }
        }
        else {
            // Check if the user age is less than 0
            if (age < 0) {
                return {
                    name: validateName,
                    age: "Please enter a number greater than 0",
                    role: ""
                };
            }
            // Check if the user age is less than 0 and less than 18
            if (age > 0 && age < 18) {
                return {
                    name: validateName,
                    age: "You must be older than 17",
                    role: "Access Denied"
                };
            }
            // Check if the admin age is less than 101 and greater than 17
            if (age >= 18 && age <= 100) {
                return {
                    name: validateName,
                    age: "",
                    role: "Access Granted"
                };
            }
        }
    }
};

const submitForm = (event) => {
    // prevent form submission
    event.preventDefault();
    // get field data
    const data = new FormData(event.target);
    // generate validation messages
    let messages = {
        name: validateName(data.get(name).trim()),
        age: validateUserBasedOnAgeandRole(
            ~~data.get(age),
            data.get(role)
        )?.age,
        role: validateUserBasedOnAgeandRole(
            ~~data.get(age),
            data.get(role)
        )?.role
    };

    console.log(messages);
    // Remove Error Classs if success
    if (messages.role === "Access Granted") {
        document
            .querySelector("#role-message")
            .classList.remove("text-red-500");
        config.role=data.get("role");
    } 
    // Add Error Class if failure
    else {
        document
            .querySelector("#role-message")
            .classList.add("text-red-500");
    }
    // Append Validation Messages
    for (let i = 0; i < user.length; i++) {
        document.querySelector(
            `#${user[i]}-message`
        ).textContent = messages[user[i]];
    }
};
function toggleTheme() {
    const html = document.documentElement;

    if (html.classList.contains("dark")) {
        html.classList.remove("dark");
        config.theme = "light";
    } else {
        html.classList.add("dark");
        config.theme = "dark";
    }
}
console.log(gsap)

fields.forEach((field,index) => {
    gsap.from(field, {
  opacity: 0, 
  x: 100, 
  duration: 0.2*index
});
});