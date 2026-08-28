const data = {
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
  }
};

let selectedCollege = "";
let selectedEvent = "";

function goTo(stepId) {
  document.querySelectorAll("[id^='step']").forEach(el => el.classList.add("hidden"));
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