// users data
const USERS = [
    {
        username: "kyrelle.ramos", 
        password: "dlsu1234",
        fullName: "Kyrelle Ramos", 
        id: "12345678",
        degree: "BS Information Technology",
        term: "Term 3 (2026-2027)",
        schedule: [
            { 
                code: "ITPROG1",
                title: "Computer Programming 1",
                day: "MW",
                time: "10:00-11:30AM",
                room: "ROOM#015"
            },
            { 
                code: "ITDATA1",
                title: "Database 1",
                day: "TF",
                time: "08:00-9:30AM",
                room: "ROOM#012"
            },
        ]
    },
    {
        username: "christian.yu", 
        password: "dlsu1234",
        fullName: "Christian Yu", 
        id: "12345679",
        degree: "BS Information Technology",
        term: "Term 3 (2026-2027)",
        schedule: [
            { 
                code: "ITPROG1",
                title: "Computer Programming 1",
                day: "MW",
                time: "10:00-11:30AM",
                room: "ROOM#015"
            },
            { 
                code: "ITDATA1",
                title: "Database 1",
                day: "TF",
                time: "08:00-9:30AM",
                room: "ROOM#012"
            },
        ]
    },
];

// cookie helpers
function setCookie(name, value) {
    document.cookie = name + "=" + value + ";path=/";
}

function getCookie(name) {

    let allCookies = document.cookie;
    let parts = allCookies.split(";");

    for (let i = 0; i < parts.length; i++) {
        let c = parts[i].trim();
        if (c.indexOf(name + "=") === 0) {
            return c.substring(name.length + 1, c.length);
        }
    }

    return "";
}

function deleteCookie(name) {
    document.cookie = name + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/";
}

// theme (per-user cookie)
function applyTheme(theme, username) {
    document.body.className = theme === "light" ? "" : "theme-" + theme;
    setCookie("theme_" + username, theme);
}

// on doc load
window.addEventListener("DOMContentLoaded", function () {

    // login page
    const form = document.getElementById("loginForm");
    if (form) {
        if (getCookie("user")) {
            location.href = "dashboard.html";
        }

        form.onsubmit = function (e){
            e.preventDefault();
            const usernameInput = document.getElementById("username");
            const passwordInput = document.getElementById("password");
            const errorMsg = document.getElementById("error");

            let foundUser = null;
            for (let i = 0; i < USERS.length; i++){
                if (USERS[i].username === usernameInput.value && USERS[i].password === passwordInput.value) {
                    foundUser = USERS[i];
                    break;
                }
            }

            if (foundUser){
                setCookie("user", foundUser.username);
                location.href = "dashboard.html";
            } else {
                errorMsg.textContent = "Invalid username or password";
            }
        };
    }


    // dashboard pge
    const logoutBtn = document.getElementById("logout");

    if (logoutBtn){
        if (!getCookie("user")) {
            location.href = "index.html";
        }

        let currentUser = null;
        for (let i = 0; i < USERS.length; i++) {
            if (USERS[i].username === getCookie("user")) {
                currentUser = USERS[i];
                break;
            }
        }

        if (!currentUser) {
            setCookie("user", "");
            location.href = "index.html";
        }

        // apply this user's saved theme (else default light)
        applyTheme(getCookie("theme_" + currentUser.username) || "light", currentUser.username);

        // fill in profile
        document.getElementById("name").textContent     = currentUser.fullName;
        document.getElementById("username").textContent = currentUser.username;
        document.getElementById("fullname").textContent = currentUser.fullName;
        document.getElementById("id").textContent       = currentUser.id;
        document.getElementById("degree").textContent   = currentUser.degree;
        document.getElementById("term").textContent     = currentUser.term;

        // fill in schedule
        let rows = "";
        for (let i = 0; i < currentUser.schedule.length; i++) {
            let s = currentUser.schedule[i];
            rows = rows + "<tr><td>" + s.code + "</td><td>" + s.title + "</td><td>" + s.day + "</td><td>" + s.time + "</td><td>" + s.room + "</td></tr>";
        }

        document.getElementById("schedule").innerHTML = rows;

        // theme dropdown
        const themeSelect = document.getElementById("theme");
        themeSelect.value = getCookie("theme_" + currentUser.username) || "light";
        themeSelect.onchange = function (e) {
            applyTheme(e.target.value, currentUser.username);
        };

        // logout button
        logoutBtn.onclick = function () {
            deleteCookie("user");
            location.href = "index.html";
        };
    }
});