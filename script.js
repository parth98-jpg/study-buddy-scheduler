
// STUDY BUDDY SCHEDULER
// Subject Management System

let subjects = JSON.parse(localStorage.getItem("studyBuddySubjects") || "[]");

// Add subject management design
const subjectStyle = document.createElement("style");

subjectStyle.textContent = `
.subject-section {
    background: white;
    padding: 28px;
    border-radius: 17px;
    border: 1px solid #eeeaf5;
    margin: 25px 0;
}

.subject-form {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin: 20px 0;
}

.subject-form input,
.subject-form select {
    padding: 12px;
    border: 1px solid #e5e0ef;
    border-radius: 9px;
    font-family: inherit;
    flex: 1;
    min-width: 130px;
}

.subject-form button {
    background: #7865bb;
    color: white;
    border: none;
    padding: 12px 20px;
    border-radius: 9px;
    cursor: pointer;
    font-weight: 600;
}

.subject-list {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
    gap: 14px;
    margin-top: 20px;
}

.subject-item {
    background: #f8f6fd;
    padding: 18px;
    border-radius: 12px;
}

.subject-item h4 {
    margin-bottom: 9px;
}

.subject-item p {
    color: #827b98;
    font-size: 13px;
}

.subject-item button {
    margin-top: 12px;
    border: none;
    background: #eeeafd;
    color: #7865bb;
    padding: 7px 12px;
    border-radius: 7px;
    cursor: pointer;
}

.empty-message {
    color: #aaa5b8;
    font-size: 14px;
}
`;

document.head.appendChild(subjectStyle);

// Create subject management section
const subjectSection = document.createElement("section");

subjectSection.className = "subject-section";

subjectSection.innerHTML = `
    <h3>My Subjects</h3>
    <p class="empty-message">
        Add your subjects and organize your studies.
    </p>

    <form class="subject-form" id="subjectForm">

        <input
            type="text"
            id="subjectName"
            placeholder="Enter subject name"
            required
        >

        <select id="subjectDifficulty" required>
            <option value="">Select difficulty</option>
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
        </select>

        <button type="submit">+ Add Subject</button>

    </form>

    <div class="subject-list" id="subjectList"></div>
`;

// Insert section into dashboard
const welcomeSection = document.querySelector(".welcome");

welcomeSection.after(subjectSection);

// Save subjects
function saveSubjects() {
    localStorage.setItem(
        "studyBuddySubjects",
        JSON.stringify(subjects)
    );
}

// Display subjects
function displaySubjects() {

    const subjectList = document.getElementById("subjectList");

    subjectList.innerHTML = "";

    if (subjects.length === 0) {
        subjectList.innerHTML =
            '<p class="empty-message">No subjects added yet.</p>';
    }

    subjects.forEach((subject, index) => {

        const item = document.createElement("div");

        item.className = "subject-item";

        const name = document.createElement("h4");
        name.textContent = subject.name;

        const difficulty = document.createElement("p");
        difficulty.textContent =
            "Difficulty: " + subject.difficulty;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Remove Subject";

        deleteButton.addEventListener("click", () => {
            subjects.splice(index, 1);
            saveSubjects();
            displaySubjects();
        });

        item.append(name, difficulty, deleteButton);

        subjectList.appendChild(item);

    });

    // Update dashboard subject count
    const subjectCount = document.querySelector(
        ".stat-card h2"
    );

    subjectCount.textContent = subjects.length;
}

// Add new subject
document.getElementById("subjectForm").addEventListener(
    "submit",
    function(event) {

        event.preventDefault();

        const name = document.getElementById(
            "subjectName"
        ).value.trim();

        const difficulty = document.getElementById(
            "subjectDifficulty"
        ).value;

        if (!name || !difficulty) {
            return;
        }

        const alreadyExists = subjects.some(
            subject =>
                subject.name.toLowerCase() === name.toLowerCase()
        );

        if (alreadyExists) {
            alert("This subject has already been added!");
            return;
        }

        subjects.push({
            name: name,
            difficulty: difficulty
        });

        saveSubjects();

        displaySubjects();

        this.reset();

    }
);

// Load saved subjects
displaySubjects();
