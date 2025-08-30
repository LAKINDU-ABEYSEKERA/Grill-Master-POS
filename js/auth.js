
let users = [
    {
        name: "admin",
        password: "1234"
    },{
        name:"laki",
        password:"123"
    }
];

function handleLogin() {
    let userName = document.getElementById("userName").value;
    let password = document.getElementById("password").value;

    if (!userName || !password) {
        alert("Empty Fields");
    } else {

        login(userName, password);
    }

    function login(userName, password) {

        let user = users.find(u => u.name === userName && u.password === password);

        if (user) {
            localStorage.setItem("loggedInUser", JSON.stringify(user));
            window.location.href = "home.html";
        } else {
            alert("Invalid username or password");
        }
    }

}

