// Live Clock
function updateClock() {
  const now = new Date();
  document.getElementById("clock").textContent = now.toLocaleTimeString();
}
setInterval(updateClock, 1000);
updateClock(); // initial call

// Toast Notification
function showToast(message, duration = 3000) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.remove("hidden");
  setTimeout(() => toast.classList.add("hidden"), duration);
}

// Fetch and Display Employees
let employeesData = [];

document.getElementById("fetchEmployees").addEventListener("click", () => {
  fetch("https://dummy.restapiexample.com/api/v1/employees")
    .then(res => res.json())
    .then(data => {
      employeesData = data.data || [];
      displayEmployees(employeesData);
      showToast("✅ Employee data loaded");
    })
    .catch(err => {
      console.error("Error:", err);
      showToast("❌ Failed to fetch employees");
    });
});

// Display employee names
function displayEmployees(data) {
  const list = document.getElementById("employeeList");
  if (data.length === 0) {
    list.innerHTML = "<p>No data found.</p>";
    return;
  }
  list.innerHTML = data.map(emp => `<p>👤 ${emp.employee_name} (${emp.employee_salary}$)</p>`).join('');
}

// Filter employees by name
document.getElementById("searchInput").addEventListener("input", (e) => {
  const value = e.target.value.toLowerCase();
  const filtered = employeesData.filter(emp =>
    emp.employee_name.toLowerCase().includes(value)
  );
  displayEmployees(filtered);
});

// Fetch and display random user
document.getElementById("generateUser").addEventListener("click", () => {
  const loader = document.getElementById("loader");
  const display = document.getElementById("userDisplay");

  loader.classList.remove("hidden");
  display.innerHTML = "";

  fetch("https://randomuser.me/api/")
    .then(res => res.json())
    .then(data => {
      loader.classList.add("hidden");
      const user = data.results[0];
      display.innerHTML = `
        <p><strong>Name:</strong> ${user.name.title} ${user.name.first} ${user.name.last}</p>
        <p><strong>Email:</strong> ${user.email}</p>
        <img src="WIN_20250529_13_36_10_Pro.jpg" alt="User Picture">
      `;
      showToast("🎉 User loaded");
    })
    .catch(err => {
      loader.classList.add("hidden");
      display.innerHTML = "<p style='color:red;'>Error fetching user</p>";
      showToast("❌ Failed to load user");
    });
});
