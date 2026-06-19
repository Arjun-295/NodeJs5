const apiUrl = '/api/employees';
const loading = document.getElementById('loading');
const employeeTableBody = document.querySelector('#employeeTable tbody');
const addBtn = document.getElementById('addBtn');
const employeeModal = document.getElementById('employeeModal');
const closeBtn = document.querySelector('.close-btn');
const employeeForm = document.getElementById('employeeForm');
const modalTitle = document.getElementById('modalTitle');

let editingId = null;

async function showLoading(action) {
  loading.classList.remove('hidden');
  try {
    await action();
  } finally {
    loading.classList.add('hidden');
  }
}

async function fetchEmployees() {
  await showLoading(async () => {
    const res = await fetch(apiUrl);
    const data = await res.json();
    renderTable(data);
  });
}

function renderTable(employees) {
  employeeTableBody.innerHTML = '';
  employees.forEach(emp => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${emp.id}</td>
      <td>${emp.name}</td>
      <td>${emp.age}</td>
      <td>${emp.mobile}</td>
      <td>${emp.city}</td>
      <td>${emp.department}</td>
      <td>${emp.salary}</td>
      <td>
        <button onclick="editEmployee(${emp.id})">Edit</button>
        <button onclick="deleteEmployee(${emp.id})">Delete</button>
      </td>
    `;
    employeeTableBody.appendChild(tr);
  });
}

addBtn.addEventListener('click', () => {
  editingId = null;
  modalTitle.textContent = 'Add Employee';
  employeeForm.reset();
  employeeModal.classList.remove('hidden');
});

closeBtn.addEventListener('click', () => {
  employeeModal.classList.add('hidden');
});

employeeForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const employeeData = {
    name: document.getElementById('empName').value,
    age: Number(document.getElementById('empAge').value),
    mobile: document.getElementById('empMobile').value,
    city: document.getElementById('empCity').value,
    department: document.getElementById('empDepartment').value,
    salary: Number(document.getElementById('empSalary').value)
  };

  if (editingId) {
    await showLoading(async () => {
      await fetch(`${apiUrl}/${editingId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(employeeData)
      });
    });
  } else {
    await showLoading(async () => {
      await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(employeeData)
      });
    });
  }
  
  employeeModal.classList.add('hidden');
  fetchEmployees();
});

async function editEmployee(id) {
  await showLoading(async () => {
    const res = await fetch(`${apiUrl}/${id}`);
    const emp = await res.json();
    
    editingId = id;
    modalTitle.textContent = 'Edit Employee';
    document.getElementById('empId').value = emp.id;
    document.getElementById('empName').value = emp.name;
    document.getElementById('empAge').value = emp.age;
    document.getElementById('empMobile').value = emp.mobile;
    document.getElementById('empCity').value = emp.city;
    document.getElementById('empDepartment').value = emp.department;
    document.getElementById('empSalary').value = emp.salary;
    
    employeeModal.classList.remove('hidden');
  });
}

async function deleteEmployee(id) {
  if (confirm('Are you sure you want to delete this employee?')) {
    await showLoading(async () => {
      await fetch(`${apiUrl}/${id}`, { method: 'DELETE' });
      fetchEmployees();
    });
  }
}

// Initial fetch
fetchEmployees();
