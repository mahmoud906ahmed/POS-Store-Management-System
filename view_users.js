document.addEventListener("DOMContentLoaded", function () {
    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
    const tableBody = document.getElementById("users-table-body");

    if (!loggedInUser) {
        tableBody.innerHTML = `<tr><td colspan="7">No user is currently logged in.</td></tr>`;
        return;
    }

    const row = document.createElement("tr");
    row.innerHTML = `
        <td>1</td>
        <td>${loggedInUser.username}</td>
        <td>${loggedInUser.firstName}</td>
        <td>${loggedInUser.email}</td>
        <td>${loggedInUser.phone}</td>
        <td>${loggedInUser.password}</td>
    `;
    tableBody.appendChild(row);
});
