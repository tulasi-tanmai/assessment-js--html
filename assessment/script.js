// ⏰ Live Clock
function updateClock() {
  const now = new Date();
  document.getElementById("clock").textContent = now.toLocaleTimeString();
}
setInterval(updateClock, 1000);
updateClock(); // initial call

// 🔔 Toast Message
function showToast(message, duration = 3000) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.remove("hidden");
  setTimeout(() => toast.classList.add("hidden"), duration);
}

// 📊 Fetch Employees
let employees = [];

document.getElementById("fetchEmployees").addEventListener("click", () => {
  fetch("https://dummy.restapiexample.com/api/v1/employees")
    .then(res => res.json())
    .then(data => {
      employees = data.data || [];
      displayEmployees(employees);
      showToast("✅ Employees Loaded");
    })
    .catch(err => {
      console.error(err);
      showToast("❌ Failed to load employees");
    });
});

// 🔎 Filter employees
document.getElementById("searchInput").addEventListener("input", (e) => {
  const value = e.target.value.toLowerCase();
  const filtered = employees.filter(emp =>
    emp.employee_name.toLowerCase().includes(value)
  );
  displayEmployees(filtered);
});

// 📤 Display employees
function displayEmployees(list) {
  const container = document.getElementById("employeeList");
  if (list.length === 0) {
    container.innerHTML = "<p>No employee found.</p>";
    return;
  }
  container.innerHTML = list.map(emp => `<p>👤 ${emp.employee_name} - 💰 ${emp.employee_salary}$</p>`).join('');
}

// 🧑 Get Random User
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
      showToast("🎉 User Generated");
    })
    .catch(err => {
      loader.classList.add("hidden");
      console.error(err);
      display.innerHTML = "<p style='color:red;'>Failed to fetch user.</p>";
      showToast("❌ Failed to generate user");
    });
});
