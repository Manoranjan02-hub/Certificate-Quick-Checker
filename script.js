const ADMIN_PASSWORD = "chennai2026"; // change this to your own password

let data = {
  "Anna University": {
    "Tech Symposium – 15 Jan 2026": {
      "CERT001": { name: "Arun Kumar", dept: "CSE", year: "3rd Year", achievement: "1st Prize – Web Dev" },
      "CERT002": { name: "Divya S", dept: "ECE", year: "2nd Year", achievement: "Participation" }
    }
  },
  "SRM Institute of Science and Technology": {
    "Hackathon Chennai – 10 Feb 2026": {
      "CERT101": { name: "Ramesh P", dept: "IT", year: "4th Year", achievement: "Winner" }
    }
  },
  "VIT Chennai": {
    "Cultural Fest – 05 Mar 2026": {
      "CERT201": { name: "Priya M", dept: "Mechanical", year: "1st Year", achievement: "Participation" }
    }
  },
  "SSN College of Engineering": {
    "AI Conclave – 20 Mar 2026": {
      "CERT301": { name: "Karthik R", dept: "AI & DS", year: "3rd Year", achievement: "Best Paper Award" }
    }
  },
  "Loyola College": {
    "Inter-College Quiz – 02 Apr 2026": {
      "CERT401": { name: "Sneha V", dept: "Commerce", year: "2nd Year", achievement: "Runner-up" }
    }
  },
  "Sathyabama Institute of Science and Technology": {
    "Innovation Summit – 12 Apr 2026": {
      "CERT501": { name: "Vignesh T", dept: "CSE", year: "3rd Year", achievement: "Participation" }
    }
  },
  "Velammal Engineering College": {
    "Robotics Expo – 18 Apr 2026": {
      "CERT601": { name: "Meena K", dept: "EEE", year: "2nd Year", achievement: "2nd Prize" }
    }
  },
  "Saveetha Engineering College": {
    "Coding Marathon – 25 Apr 2026": {
      "CERT701": { name: "Harish B", dept: "IT", year: "4th Year", achievement: "Participation" }
    }
  }
};

// Load any previously uploaded CSV data (overrides the demo data above)
const saved = localStorage.getItem("certData_v2");
if (saved) data = JSON.parse(saved);

let selectedCollege = "";
let selectedEvent = "";

function goTo(stepId) {
  document.querySelectorAll("[id^='step'], #adminLogin, #adminPanel").forEach(el => el.classList.add("hidden"));
  document.getElementById(stepId).classList.remove("hidden");
  if (stepId === "step1") loadColleges();
}

function loadColleges() {
  const container = document.getElementById("collegeButtons");
  container.innerHTML = "";
  for (const college in data) {
    const btn = document.createElement("button");
    btn.textContent = college;
    btn.onclick = () => selectCollege(college);
    container.appendChild(btn);
  }
}

function selectCollege(college) {
  selectedCollege = college;
  document.getElementById("step2Title").textContent = "Events at " + college;
  const container = document.getElementById("eventButtons");
  container.innerHTML = "";
  for (const event in data[college]) {
    const btn = document.createElement("button");
    btn.textContent = event;
    btn.onclick = () => selectEvent(event);
    container.appendChild(btn);
  }
  goTo("step2");
}

function selectEvent(event) {
  selectedEvent = event;
  document.getElementById("step3Title").textContent = event;
  document.getElementById("result").innerHTML = "";
  document.getElementById("certInput").value = "";
  goTo("step3");
}

function checkCertificate() {
  const input = document.getElementById("certInput").value.trim().toUpperCase();
  const resultDiv = document.getElementById("result");
  const certs = data[selectedCollege][selectedEvent];

  if (certs[input]) {
    const c = certs[input];
    resultDiv.className = "valid";
    resultDiv.innerHTML = `
      ✅ <strong>Valid Certificate</strong><br>
      Name: ${c.name}<br>
      Department: ${c.dept}<br>
      Year: ${c.year}<br>
      Achievement: ${c.achievement}
    `;
  } else {
    resultDiv.className = "invalid";
    resultDiv.innerHTML = "❌ Certificate Not Found";
  }
}

function checkAdminLogin() {
  const entered = document.getElementById("adminPass").value;
  if (entered === ADMIN_PASSWORD) {
    goTo("adminPanel");
  } else {
    document.getElementById("loginError").textContent = "Wrong password. Try again.";
  }
}

function handleCSVUpload() {
  const file = document.getElementById("csvFile").files[0];
  if (!file) return alert("Choose a CSV file first");

  Papa.parse(file, {
    header: true,
    skipEmptyLines: true,
    complete: function(results) {
      results.data.forEach(row => {
        const { college, event, certId, name, dept, year, achievement } = row;
        if (!data[college]) data[college] = {};
        if (!data[college][event]) data[college][event] = {};
        data[college][event][certId.trim().toUpperCase()] = { name, dept, year, achievement };
      });
      localStorage.setItem("certData_v2", JSON.stringify(data));
      document.getElementById("uploadStatus").innerHTML = "✅ Uploaded! New colleges/events added.";
    }
  });
}
