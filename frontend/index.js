document.getElementById("jobForm").addEventListener("submit", async function (e) {
  e.preventDefault();

  let date = document.getElementById("available_from").value;

  let data = {
    firstName: document.getElementById("firstName").value,
    lastName: document.getElementById("lastName").value,
    email: document.getElementById("email").value,
    phone: document.getElementById("phone").value,
    city: document.getElementById("city").value,
    experience: document.getElementById("experience").value,
    skills: document.getElementById("skills").value,
    degree: document.getElementById("degree").value,
    university: document.getElementById("university").value,
    linkedin: document.getElementById("linkedin").value,
    portfolio: document.getElementById("portfolio").value,
    resumeLink: document.getElementById("resumeLink").value,        // Fixed key
    coverLetterLink: document.getElementById("coverLetterLink").value, // Fixed key
    available_from: date,
    workType: document.getElementById("workType").value,
  };

  try {
    const res = await fetch("http://localhost:3000/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const result = await res.text();
    alert(result);
    document.getElementById("jobForm").reset();
  } catch (err) {
    console.error("Error inserting into database:", err);
  }
});
