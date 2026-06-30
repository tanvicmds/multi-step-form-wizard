function showStep(step) {
    forms.forEach(form => {
        form.classList.add("hidden");
    })
    forms[step].classList.remove("hidden");
    currentStep = step;
    if (step > 0) {
        sidebarItems.forEach((item, index) => {
            item.classList.toggle("active", index === step - 1);
            item.classList.toggle("completed", index < step - 1);
        });

        progressSteps.forEach((item, index) => {
            item.classList.toggle("active", index === step - 1);
            item.classList.toggle("completed", index < step - 1);
        });

        progressPercentage.textContent = `${step * 25}% Completed`;
    }
    if (step !== 1) {
        hide(clearForm, true);
        hide(prevBtn, false);
    } else if (step == 1) {
        hide(clearForm, false);
        hide(prevBtn, true);
    }
    if (step == 4) {
        hide(submitBtn, false);
        hide(nextButton, true);
    } else {
        hide(submitBtn, true);
        hide(nextButton, false);
    }
    if (step == 0) {
        hide(applicationForm, true);
        hide(landingPage, false);
    }
    document.querySelector(".step-header").textContent = stepHeaders[step];
    document.querySelector(".step-subheader").textContent = stepSubHeaders[step];
}
function nextBtn() {
    showStep(currentStep + 1);
}
function previousBtn() {
    showStep(currentStep - 1);
}
function hide(btn, bool) {
    if (bool == true) {
        btn.classList.add("hidden");
    } else {
        btn.classList.remove("hidden");
    }
}
function saveCurrentStep() {
    switch (currentStep) {
        case 1:
            details.fname = document.getElementById("fullName").value;
            details.email = document.getElementById("email").value;
            details.phn = document.getElementById("phoneNum").value;
            details.dob = document.getElementById("dob").value;
            details.gender = document.querySelector('input[name="gender"]:checked')?.value || "";
            details.address = document.getElementById("address").value;
            details.country = document.getElementById("country").value;
            details.state = document.getElementById("state").value;
            details.city = document.getElementById("city").value;
            details.zip = document.getElementById("zip").value;
            document.getElementById("email-disabled").value = details.email;
            break;
        case 2:
            details.username = document.getElementById("username").value;
            details.password = document.getElementById("passw").value;
            details.role = document.getElementById("role").value;
            details.role_exp = document.getElementById("role-exp").value;
            details.profileSummary = document.getElementById("profileSummary").value;
            break;
        case 3:
            details.education = [];
            details.skills = [];
            details.experience = [];
            document.querySelectorAll(".education-card").forEach(card => {
                details.education.push({
                    degree: card.querySelector(".degree").value,
                    college: card.querySelector(".college").value,
                    university: card.querySelector(".university").value,
                    year: card.querySelector(".passingYear").value,
                    cgpa: card.querySelector(".cgpa").value
                });
            });
            document.querySelectorAll(".skill-card").forEach(card => {
                details.skills.push({
                    name: card.querySelector(".skill-input").value,
                    experience: card.querySelector(".skill-experience").value,
                    proficiency: card.querySelector(".skill-proficiency").value
                });
            });
            document.querySelectorAll(".experience-card").forEach(card => {
                details.experience.push({
                    company: card.querySelector(".company").value,
                    position: card.querySelector(".position").value,
                    startDate: card.querySelector(".startDate").value,
                    endDate: card.querySelector(".endDate").value,
                    description: card.querySelector(".description").value
                });
            });
            break;
    }
}
function validateCurrentStep() {
    showFormMessage("");
    if (currentStep === 3) {
        return validateStepThree();
    }
    const inputs = forms[currentStep].querySelectorAll("input, select, textarea");
    for (const input of inputs) {
        if (!input.checkValidity()) {
            input.reportValidity();
            return false;
        }
    }
    // inputs.forEach(input => {
    //     if (!input.checkValidity()) {
    //         input.reportValidity();
    //         return false;
    //     }
    // });
    if (currentStep === 2) {
        const pass = document.getElementById("passw");
        const conf = document.getElementById("confpassw");
        if (pass.value !== conf.value) {
            alert("Passwords do not match");
            return false;
        }
    }
    return true;
}

function loadSavedData() {
    const saved = localStorage.getItem("applicationData");
    if (saved) {
        Object.assign(details, JSON.parse(saved));
    }
    document.getElementById("fullName").value = details.fname;
    document.getElementById("email").value = details.email;
    document.getElementById("phoneNum").value = details.phn;
    document.getElementById("dob").value = details.dob;
    const gender = document.querySelector(`input[name="gender"][value="${details.gender}"]`);
    if (gender) {
        gender.checked = true;
    }
    document.getElementById("address").value = details.address;
    document.getElementById("city").value = details.city;
    document.getElementById("state").value = details.state;
    document.getElementById("country").value = details.country;
    document.getElementById("zip").value = details.zip;
    document.getElementById("username").value = details.username;
    document.getElementById("passw").value = details.password;
    document.getElementById("confpassw").value = details.password;
    document.getElementById("role").value = details.role;
    document.getElementById("role-exp").value = details.role_exp;
    document.getElementById("profileSummary").value = details.profileSummary;
    document.getElementById("email-disabled").value = details.email;
}

function addEducationCard() {
    const area = document.querySelector(".education-cards");
    const card = document.createElement("div");
    card.classList.add("education-card");
    card.innerHTML = `
        <label>
            Degree
            <input type="text" class="degree" required>
        </label>
        <label>
            College
            <input type="text" class="college" required>
        </label>
        <label>
            University
            <input type="text" class="university" required>
        </label>
        <label>
            Passing Year
            <input type="number" class="passingYear" required>
        </label>
        <label>
            CGPA
            <input type="number" step="any" class="cgpa" required>
        </label>
        <button type="button" class="deleteEdu">
            Delete
        </button>
    `;
    area.appendChild(card);
    card.querySelector(".deleteEdu")
    .addEventListener("click", (event) => {
        const cards = document.querySelectorAll(".education-card");
        if (cards.length <= 1) {
            showFormMessage("At least one education record is required.");
            return;
        }
        event.target.closest(".education-card").remove();
        showFormMessage("");
    });

}

function addSkill() {
    const area = document.querySelector(".skill-cards");
    const div = document.createElement("div");
    div.className = "skill-card";
    div.innerHTML = `
        <label>
        Skill
        <input type ="text" class="skill-input" required>
    </label >
    <label>
        Experience
        <input type="text" class="skill-experience" required>
    </label>
    <label>
        Proficiency
        <select class="skill-proficiency" required>
            <option value="" disabled selected>Select</option>
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
            <option value="Expert">Expert</option>
        </select>
    </label>
    <button type="button" class="deleteSkill">
        Delete
    </button>
    `;
    area.appendChild(div);
    div.querySelector("button")
    .addEventListener("click", (event) => {
        const cards = document.querySelectorAll(".skill-card");
        if (cards.length <= 1) {
            showFormMessage("At least one skill record is required.");
            return;
        }
        event.target.closest(".skill-card").remove();
        showFormMessage("");
    });

}


function addExperience() {
    const area = document.querySelector(".experience-cards");
    const card = document.createElement("div");
    card.classList.add("experience-card");
    card.innerHTML = `
        <label>
        Job Role
            <input type="text" class="position" required>
        </label >
        <label>
            Company
            <input type="text" class="company" required>
        </label>
        <label>
            Start Date
            <input type="date" class="startDate" required>
        </label>
        <label>
            End Date
            <input type="date" class="endDate" required>
        </label>
        <label>
            Work Summary
            <textarea class="description"></textarea>
        </label>
        <button type="button" class="deleteExperience">
            Delete
        </button>
    `;
    area.appendChild(card);
    card.querySelector(".deleteExperience").addEventListener("click", (event) => {
        event.target.closest(".experience-card").remove();
    });

}

function showForm3Tab(tabIndex) {
    form3Tabs.forEach((tab, index) => {
        tab.classList.toggle("active", index === tabIndex);
    });
    form3Panels.forEach((panel, index) => {
        panel.classList.toggle("hidden", index !== tabIndex);
    });
}

function renderReview() {
    const review = document.getElementById("reviewPage");
    let educationHTML = "";
    let skillsHTML = "";
    let experienceHTML = "";
    details.education.forEach(edu => {
        educationHTML += `
            <div class="review-card">
                <h4>${edu.degree}</h4>
                <p>${edu.college}</p>
                <p>${edu.university}</p>
                <p>Passing Year: ${edu.year}</p>
                <p>CGPA: ${edu.cgpa}</p>
            </div>
        `;
    });
    details.skills.forEach(skill => {
        skillsHTML += `
            <li>
                <span>${skill.name}</span>
                <span>${skill.experience}</span>
                <span>${skill.proficiency}</span>
            </li>
        `;
    });
    details.experience.forEach(exp => {
        experienceHTML += `
            <div class="review-card">
                <h4>${exp.position}</h4>
                <p>${exp.company}</p>
                <p>${exp.startDate} - ${exp.endDate}</p>
                <p>${exp.description}</p>
            </div>
        `;
    });
    review.innerHTML = `
        <h2>Review Your Application</h2>
        <div class="review-grid">
            <section class="review-section">
                <div class="review-section-header">
                    <h3>Personal Information</h3>
                    <button type="button" class="review-edit" data-step="1">Edit</button>
                </div>
                <dl>
                    <div><dt>Full Name</dt><dd>${details.fname}</dd></div>
                    <div><dt>Email</dt><dd>${details.email}</dd></div>
                    <div><dt>Phone</dt><dd>${details.phn}</dd></div>
                    <div><dt>Date of Birth</dt><dd>${details.dob}</dd></div>
                    <div><dt>Gender</dt><dd>${details.gender}</dd></div>
                    <div><dt>Address</dt><dd>${details.address}</dd></div>
                    <div><dt>Country</dt><dd>${details.country}</dd></div>
                    <div><dt>State</dt><dd>${details.state}</dd></div>
                    <div><dt>City</dt><dd>${details.city}</dd></div>
                    <div><dt>ZIP</dt><dd>${details.zip}</dd></div>
                </dl>
            </section>
            <section class="review-section">
                <div class="review-section-header">
                    <h3>Account Information</h3>
                    <button type="button" class="review-edit" data-step="2">Edit</button>
                </div>
                <dl>
                    <div><dt>Username</dt><dd>${details.username}</dd></div>
                    <div><dt>Role</dt><dd>${details.role}</dd></div>
                    <div><dt>Experience</dt><dd>${details.role_exp}</dd></div>
                    <div><dt>Summary</dt><dd>${details.profileSummary}</dd></div>
                </dl>
            </section>
            <section class="review-section">
                <div class="review-section-header">
                    <h3>Education</h3>
                    <button type="button" class="review-edit" data-step="3" data-tab="0">Edit</button>
                </div>
                ${educationHTML}
            </section>
            <section class="review-section">
                <div class="review-section-header">
                    <h3>Skills</h3>
                    <button type="button" class="review-edit" data-step="3" data-tab="1">Edit</button>
                </div>
                <ul class="review-skills">
                    ${skillsHTML}
                </ul>
            </section>
            <section class="review-section">
                <div class="review-section-header">
                    <h3>Experience</h3>
                    <button type="button" class="review-edit" data-step="3" data-tab="2">Edit</button>
                </div>
                ${experienceHTML}
            </section>
        </div>
    `;
}

function updatePasswordStrength() {
    const password = document.getElementById("passw").value;
    const strengthBox = document.querySelector(".password-strength");
    let score = 0;
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    strengthBox.className = "password-strength";
    if (!password) {
        strengthBox.textContent = "";
        return;
    }
    if (score <= 2) {
        strengthBox.textContent = "Weak";
        strengthBox.classList.add("weak");
    } else if (score <= 4) {
        strengthBox.textContent = "Medium";
        strengthBox.classList.add("medium");
    } else {
        strengthBox.textContent = "Strong";
        strengthBox.classList.add("strong");
    }
}

function showFormMessage(message) {
    const formMessage = document.getElementById("formMessage");

    if (formMessage) {
        formMessage.textContent = message;
    }
}

function validateStepThree() {
    const tabSections = [
        {
            name: "Education",
            panel: document.querySelector(".education-details"),
            tabIndex: 0
        },
        {
            name: "Skills",
            panel: document.querySelector(".skill-details"),
            tabIndex: 1
        },
        {
            name: "Experience",
            panel: document.querySelector(".experience-details"),
            tabIndex: 2
        }
    ];
    if (document.querySelectorAll(".education-card").length === 0) {
        showForm3Tab(0);
        showFormMessage("At least one education record is required.");
        return false;
    }
    if (document.querySelectorAll(".skill-card").length === 0) {
        showForm3Tab(1);
        showFormMessage("At least one skill record is required.");
        return false;
    }
    for (const section of tabSections) {
        const inputs = section.panel.querySelectorAll("input, select, textarea");

        for (const input of inputs) {
            if (!input.checkValidity()) {
                showForm3Tab(section.tabIndex);
                showFormMessage(`Complete all required fields in ${section.name} before continuing.`);
                input.reportValidity();
                return false;
            }
        }
    }
    showFormMessage("");
    return true;
}

const landingPage = document.querySelector(".landing-page");
const form1 = document.querySelector(".form-1");
const form2 = document.querySelector(".form-2");
const form3 = document.querySelector(".form-3");
const form4 = document.querySelector(".form-4");
const applicationForm = document.querySelector(".application-form");
const nextButton = document.getElementById("next");
const prevBtn = document.getElementById("previous");
const clearForm = document.getElementById("clearForm");
const fillFormBtn = document.getElementById("fillFormBtn");
const submitBtn = document.getElementById("submitBtn");
const saveExitBtn = document.getElementById("saveExitBtn");
const stepHeaders = ["", "Personal Information", "Account Information", "Education, Skills & Experience", "Review & Submit"];
const stepSubHeaders = ["", "Enter your personal details.", "Create your account credentials.", "Add your education, skills and work experience.", "Review your application before submission."];
const sidebarItems = document.querySelectorAll(".sidebar li");
const progressSteps = document.querySelectorAll(".progress-bar .step");
const progressPercentage = document.querySelector(".progress-percentage");
const form3Tabs = document.querySelectorAll(".form3-tabs button");
const form3Panels = [
    document.querySelector(".education-details"),
    document.querySelector(".skill-details"),
    document.querySelector(".experience-details")
];
const passwordInput = document.getElementById("passw");

applicationForm.classList.add("hidden");
form1.classList.add("hidden");
form2.classList.add("hidden");
form3.classList.add("hidden");
form4.classList.add("hidden");

const details = {
    fname: "",
    email: "",
    phn: "",
    dob: "",
    gender: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    country: "",
    username: "",
    password: "",
    role: "",
    role_exp: "",
    profileSummary: "",
    education: [],
    skills: [],
    experience: []
}

loadSavedData();
if (details.education.length === 0) {
    addEducationCard();
} else {
    details.education.forEach(edu => {
        addEducationCard();
        const cards = document.querySelectorAll(".education-card");
        const card = cards[cards.length - 1];
        card.querySelector(".degree").value = edu.degree;
        card.querySelector(".college").value = edu.college;
        card.querySelector(".university").value = edu.university;
        card.querySelector(".passingYear").value = edu.year;
        card.querySelector(".cgpa").value = edu.cgpa;
    });
}

if (details.skills.length === 0) {
    addSkill();
} else {
    details.skills.forEach(skill => {
        addSkill();
        const cards = document.querySelectorAll(".skill-card");
        const card = cards[cards.length - 1];
        card.querySelector(".skill-input").value = skill.name || "";
        card.querySelector(".skill-experience").value = skill.experience || "";
        card.querySelector(".skill-proficiency").value = skill.proficiency || "";
    });
}

if (details.experience.length === 0) {
    addExperience();
} else {
    details.experience.forEach(exp => {
        addExperience();
        const cards = document.querySelectorAll(".experience-card");
        const card = cards[cards.length - 1];
        card.querySelector(".position").value = exp.position;
        card.querySelector(".company").value = exp.company;
        card.querySelector(".startDate").value = exp.startDate;
        card.querySelector(".endDate").value = exp.endDate;
        card.querySelector(".description").value = exp.description;
    });
}

const forms = [landingPage, form1, form2, form3, form4];
let currentStep = 0;
fillFormBtn.addEventListener("click", () => {
    applicationForm.classList.remove("hidden");
    showStep(1);
});
nextButton.addEventListener("click", () => {
    if (validateCurrentStep()) {
        saveCurrentStep();
        localStorage.setItem(
            "applicationData",
            JSON.stringify(details)
        );
        if (currentStep == 3) {
            renderReview();
        }
        showStep(currentStep + 1);
    }
}

);
prevBtn.addEventListener("click", () => showStep(currentStep - 1));
clearForm.addEventListener("click", () => {
    document.querySelector("form").reset();
})
saveExitBtn.addEventListener("click", () => {
    saveCurrentStep();
    localStorage.setItem(
        "applicationData",
        JSON.stringify(details)
    );
    alert("Progress Saved!");
    showStep(0);
});
submitBtn.addEventListener("click", () => {
    localStorage.removeItem("applicationData");
    alert("Application Submitted Successfully!");
    location.reload();
});

document.getElementById("addEducation").addEventListener("click", addEducationCard);
document.getElementById("addSkill").addEventListener("click", addSkill);
document.getElementById("addExperience").addEventListener("click", addExperience);

form3Tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => {
        showForm3Tab(index);
    });
});
showForm3Tab(0);

passwordInput.addEventListener("input", updatePasswordStrength);
updatePasswordStrength();

document.getElementById("reviewPage").addEventListener("click", (event) => {
    const editButton = event.target.closest(".review-edit");
    if (!editButton){
        return;
    }
    const step = Number(editButton.dataset.step);
    const tab = editButton.dataset.tab;
    showStep(step);
    if (tab !== undefined) {
        showForm3Tab(Number(tab));
    }
});

