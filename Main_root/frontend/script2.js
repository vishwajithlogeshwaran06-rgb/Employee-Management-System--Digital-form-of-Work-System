let employees = JSON.parse(localStorage.getItem("employees")) || [];
let editIndex = localStorage.getItem("editIndex");

// Theme toggle
document.getElementById("themeToggle")?.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light");
});

// Load theme
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
}

// ADD / UPDATE
document.getElementById("empForm")?.addEventListener("submit", function (e) {
    e.preventDefault();
    let basic = Number(document.getElementById("salary").value);
    let totalSalary = (basic * document.getElementById("days").value) + (document.getElementById("ot").value * 100);
    let emp = {
        id: document.getElementById("id").value,
        name: document.getElementById("name").value,
        designation: document.getElementById("designation").value,
        mobile: document.getElementById("mobile").value,
        totalSalary: totalSalary
    };
    if (editIndex !== null) {
        employees[editIndex] = emp;
        localStorage.removeItem("editIndex");
    } else {
        employees.push(emp);
    }
    localStorage.setItem("employees", JSON.stringify(employees));
    showMessage("Employee saved successfully!", "success");
    setTimeout(() => window.location.href = "summary_emp.html", 1500);
});

// DISPLAY
let table = document.getElementById("empTable");
if (table) {
    let tbody = table.querySelector("tbody");
    employees.forEach((emp, index) => {
        let row = tbody.insertRow();
        row.innerHTML = `
            <td>${emp.id}</td>
            <td>${emp.name}</td>
            <td>${emp.designation}</td>
            <td>${emp.mobile}</td>
            <td>₹ ${emp.totalSalary}</td>
            <td>
                <button onclick="editEmp(${index})" class="btn-secondary"><i class="fas fa-edit"></i> Edit</button>
                <button onclick="deleteEmp(${index})" class="btn-danger"><i class="fas fa-trash"></i> Delete</button>
            </td>
        `;
    });
}

// SEARCH
document.getElementById("searchInput")?.addEventListener("input", function() {
    let filter = this.value.toLowerCase();
    let rows = table.querySelectorAll("tbody tr");
    rows.forEach(row => {
        let text = row.textContent.toLowerCase();
        row.style.display = text.includes(filter) ? "" : "none";
    });
});

// SORT
document.querySelectorAll("th[data-sort]").forEach(th => {
    th.addEventListener("click", () => {
        let sortBy = th.dataset.sort;
        employees.sort((a, b) => a[sortBy] > b[sortBy] ? 1 : -1);
        localStorage.setItem("employees", JSON.stringify(employees));
        location.reload();
    });
});

// DELETE with modal
function deleteEmp(index) {
    document.getElementById("modalText").textContent = "Are you sure you want to delete this employee?";
    document.getElementById("modal").style.display = "block";
    document.getElementById("confirmBtn").onclick = () => {
        employees.splice(index, 1);
        localStorage.setItem("employees", JSON.stringify(employees));
        document.getElementById("modal").style.display = "none";
        location.reload();
    };
    document.getElementById("cancelBtn").onclick = () => {
        document.getElementById("modal").style.display = "none";
    };
}

// EDIT
function editEmp(index) {
    localStorage.setItem("editIndex", index);
    window.location.href = "add_emp.html";
}

// LOAD DATA FOR EDIT
if (editIndex !== null && document.getElementById("id")) {
    let emp = employees[editIndex];
    document.getElementById("id").value = emp.id;
    document.getElementById("name").value = emp.name;
    document.getElementById("designation").value = emp.designation;
    document.getElementById("mobile").value = emp.mobile;
}

// Modal close
document.querySelector(".close")?.addEventListener("click", () => {
    document.getElementById("modal").style.display = "none";
});

// Message function
function showMessage(msg, type) {
    let div = document.createElement("div");
    div.textContent = msg;
    div.className = `message ${type}`;
    div.style.cssText = `position:fixed;top:20px;left:50%;transform:translateX(-50%);padding:10px;border-radius:5px;z-index:1000;${type === "success" ? "background:#50e3c2;color:white;" : "background:#e94b3c;color:white;"}`;
    document.body.appendChild(div);
    setTimeout(() => div.remove(), 3000);
}
