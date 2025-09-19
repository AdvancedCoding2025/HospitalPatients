// Store patients as array of objects
let patients = [];

// Load patients from localStorage or initialize with default data
function loadPatients() {
  const stored = localStorage.getItem('hospitalPatients');
  if (stored) {
    patients = JSON.parse(stored);
  } else {
    // Initialize with 5 sample patients
    patients = [
      { name: "John Smith", age: 45, disease: "Hypertension" },
      { name: "Sarah Johnson", age: 32, disease: "Diabetes Type 2" },
      { name: "Michael Brown", age: 28, disease: "Asthma" },
      { name: "Emily Davis", age: 65, disease: "Arthritis" },
      { name: "Robert Wilson", age: 55, disease: "Heart Disease" }
    ];
    savePatients();
  }
}

// Save patients to localStorage
function savePatients() {
  localStorage.setItem('hospitalPatients', JSON.stringify(patients));
}

// Update patient count display
function updatePatientCount() {
  document.getElementById('patientCount').textContent = `Total Patients: ${patients.length}`;
}

// Render patients list
function renderPatients(patientList = patients) {
  const list = document.getElementById('patientList');
  list.innerHTML = '';
  
  if (patientList.length === 0) {
    list.innerHTML = '<li style="text-align: center; border-left: none;">No patients found</li>';
    return;
  }
  
  patientList.forEach((patient, index) => {
    const listItem = document.createElement('li');
    listItem.innerHTML = `
      <div class="patient-info">
        <div class="patient-name">${patient.name}</div>
        <div class="patient-details">Age: ${patient.age}</div>
        <div class="patient-details">Disease: ${patient.disease}</div>
      </div>
      <button class="delete-btn" onclick="deletePatient(${patients.indexOf(patient)})" title="Delete Patient">×</button>
    `;
    list.appendChild(listItem);
  });
  
  updatePatientCount();
}

// Delete a specific patient
function deletePatient(index) {
  if (confirm(`Are you sure you want to delete ${patients[index].name}'s record?`)) {
    patients.splice(index, 1);
    savePatients();
    renderPatients();
    document.getElementById('message').textContent = 'Patient deleted successfully!';
    setTimeout(() => {
      document.getElementById('message').textContent = '';
    }, 3000);
  }
}

// Add/Update patient
document.getElementById('patientForm').addEventListener('submit', function(e) {
  e.preventDefault();
  
  const name = document.getElementById('patientName').value.trim();
  const age = Number(document.getElementById('patientAge').value);
  const disease = document.getElementById('patientDisease').value.trim();
  
  // Validation
  if (!name || !age || !disease) {
    document.getElementById('message').textContent = 'Please fill in all fields!';
    return;
  }
  
  if (age <= 0 || age > 150) {
    document.getElementById('message').textContent = 'Please enter a valid age!';
    return;
  }
  
  // Check if patient exists (by name), then update
  const existingIndex = patients.findIndex(p => p.name.toLowerCase() === name.toLowerCase());
  
  if (existingIndex !== -1) {
    if (confirm(`Patient "${name}" already exists. Do you want to update their information?`)) {
      patients[existingIndex] = { name, age, disease };
      document.getElementById('message').textContent = 'Patient updated successfully!';
    } else {
      return;
    }
  } else {
    patients.push({ name, age, disease });
    document.getElementById('message').textContent = 'Patient added successfully!';
  }
  
  savePatients();
  renderPatients();
  this.reset();
  
  // Clear message after 3 seconds
  setTimeout(() => {
    document.getElementById('message').textContent = '';
  }, 3000);
});

// Search patient
function searchPatient() {
  const query = document.getElementById('searchBox').value.trim().toLowerCase();
  
  if (!query) {
    document.getElementById('message').textContent = 'Please enter a search term!';
    renderPatients();
    return;
  }
  
  const results = patients.filter(p => 
    p.name.toLowerCase().includes(query) || 
    p.disease.toLowerCase().includes(query)
  );
  
  renderPatients(results);
  
  if (results.length === 0) {
    document.getElementById('message').textContent = `No patients found matching "${query}"`;
  } else {
    document.getElementById('message').textContent = `Found ${results.length} patient(s) matching "${query}"`;
  }
  
  // Clear message after 5 seconds
  setTimeout(() => {
    document.getElementById('message').textContent = '';
  }, 5000);
}

// Show all patients (clear search)
function showAllPatients() {
  document.getElementById('searchBox').value = '';
  renderPatients();
  document.getElementById('message').textContent = 'Showing all patients';
  
  setTimeout(() => {
    document.getElementById('message').textContent = '';
  }, 3000);
}

// Clear all patient data
function clearAllData() {
  if (confirm('Are you sure you want to delete ALL patient records? This cannot be undone!')) {
    if (confirm('This will permanently delete all patient data. Are you absolutely sure?')) {
      patients = [];
      savePatients();
      renderPatients();
      document.getElementById('message').textContent = 'All patient data cleared!';
      
      setTimeout(() => {
        document.getElementById('message').textContent = '';
      }, 3000);
    }
  }
}

// Allow Enter key to trigger search
document.getElementById('searchBox').addEventListener('keypress', function(e) {
  if (e.key === 'Enter') {
    searchPatient();
  }
});

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
  loadPatients();
  renderPatients();
});