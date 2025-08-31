// form
const signUpButton = document.getElementById('signUp');
const signInButton = document.getElementById('signIn');
const container = document.getElementById('container');

signUpButton.addEventListener('click', () => {
	container.classList.add("right-panel-active");
});

signInButton.addEventListener('click', () => {
	container.classList.remove("right-panel-active");
});



// sign up

document.addEventListener("DOMContentLoaded", function () {
	document.getElementById("signup-form").addEventListener("submit", function (e) {
		e.preventDefault();

		const username = document.getElementById("username").value.trim();
		const firstName = document.getElementById("first-name").value.trim();
		const phone = document.getElementById("phone").value.trim();
		const email = document.getElementById("email").value.trim();
		const password = document.getElementById("password").value;
		const confirmPassword = document.getElementById("confirm-password").value;
		const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

		const users = JSON.parse(localStorage.getItem("users")) || [];

		function showMessage(type, text) {
			const messageBox = document.getElementById("message");
			const messageText = document.getElementById("message-text");

			const icon = type === "success" ? "" : "";
			messageText.textContent = `${icon} ${text}`;

			messageBox.classList.remove("success", "error-message");
			messageBox.classList.add(type === "success" ? "success" : "error-message");

			messageBox.style.display = "block";

			setTimeout(() => {
				messageBox.style.display = "none";
			}, 5000);
		}

		document.getElementById("close-message").addEventListener("click", () => {
			document.getElementById("message").style.display = "none";
		});

		if (!passwordRegex.test(password)) {
			showMessage("error", "Password must be at least 8 characters, include uppercase, lowercase, and a number.");
			return;
		}

		if (password !== confirmPassword) {
			showMessage("error", "Passwords do not match.");
			return;
		}

		if (users.find(user => user.email === email)) {
			showMessage("error", "Email already registered.");
			return;
		}

		users.push({
			username,
			firstName,
			phone,
			email,
			password
		});

		localStorage.setItem("users", JSON.stringify(users));
		showMessage("success", "Account created successfully!");

		document.getElementById("signup-form").reset();
	});
});


// login
document.addEventListener("DOMContentLoaded", function () {
	document.getElementById("signin-form").addEventListener("submit", function (e) {
		e.preventDefault();

		const email = document.getElementById("login-email").value.trim();
		const password = document.getElementById("login-password").value;

		const users = JSON.parse(localStorage.getItem("users")) || [];

		const existingUser = users.find(user => user.email === email && user.password === password);

		const messageBox = document.getElementById("message");
		const messageText = document.getElementById("message-text");

		function showMessage(type, text) {
			const icon = type === "success" ? "" : "";
			messageText.textContent = `${icon} ${text}`;

			messageBox.classList.remove("success", "error-message");
			messageBox.classList.add(type === "success" ? "success" : "error-message");
			messageBox.style.display = "block";

			setTimeout(() => {
				messageBox.style.display = "none";
			}, 3000);
		}

		if (existingUser) {
			// تأكد من وجود firstName و phone لو مش موجودين
			if (!existingUser.firstName || !existingUser.phone) {
				showMessage("error", "This account is missing required information. Please register again.");
				return;
			}

			showMessage("success", "Login successful!");
			localStorage.setItem("loggedInUser", JSON.stringify(existingUser));
			localStorage.setItem("welcomeMessage", `Welcome, ${existingUser.username}!`);

			setTimeout(() => {
				window.location.href = "index.html";
			}, 1000);
		}
		else {
			showMessage("error", "Email or password is incorrect.");
		}
	});
});

// responsive form
document.addEventListener("DOMContentLoaded", function () {
	const container = document.getElementById("container");
	const signupDiv = document.getElementById("signup-form-container");
	const loginDiv = document.getElementById("login-form-container");
	const showLogin = document.getElementById("show-login");
	const showSignup = document.getElementById("show-signup");

	function switchToLogin() {
		if (window.innerWidth <= 991) {
			signupDiv.style.display = "none";
			loginDiv.style.display = "block";
		} else {
			container.classList.remove("right-panel-active");
		}
	}

	function switchToSignup() {
		if (window.innerWidth <= 991) {
			loginDiv.style.display = "none";
			signupDiv.style.display = "block";
		} else {
			// container.classList.add("right-panel-active");
		}
	}

	if (window.innerWidth <= 991) {
		signupDiv.style.display = "none";
		loginDiv.style.display = "block";
	}

	showLogin.addEventListener("click", function (e) {
		e.preventDefault();
		switchToLogin();
	});

	showSignup.addEventListener("click", function (e) {
		e.preventDefault();
		switchToSignup();
	});
});
