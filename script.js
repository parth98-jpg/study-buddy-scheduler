
// ======================================
// STUDY BUDDY SCHEDULER
// SUBJECT MANAGEMENT + EXAM PLANNER
// ======================================

// LOAD SAVED DATA

let subjects = JSON.parse(
    localStorage.getItem("studyBuddySubjects") || "[]"
);

let exams = JSON.parse(
    localStorage.getItem("studyBuddyExams") || "[]"
);


// ======================================
// ADD DESIGN
// ======================================

const extraStyle = document.createElement("style");

extraStyle.textContent = `
.subject-section,
.exam-section {
    background: white;
    padding: 28px;
    border-radius: 17px;
    border: 1px solid #eeeaf5;
    margin: 25px 0;
}

.subject-form,
.exam-form {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin: 20px 0;
}

.subject-form input,
.subject-form select,
.exam-form input,
.exam-form select {
    padding: 12px;
    border: 1px solid #e5e0ef;
    border-radius: 9px;
    font-family: inherit;
    flex: 1;
    min-width: 130px;
    background: white;
}

.subject-form button,
.exam-form button {
    background: #7865bb;
    color: white;
    border: none;
    padding: 12px 20px;
    border-radius: 9px;
    cursor: pointer;
    font-weight: 600;
}

.subject-list,
.exam-list {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
    gap: 14px;
    margin-top: 20px;
}

.subject-item,
.exam-item {
    background: #f8f6fd;
    padding: 18px;
    border-radius: 12px;
}

.subject-item h4,
.exam-item h4 {
    margin-bottom: 9px;
}

.subject-item p,
.exam-item p {
    color: #827b98;
    font-size: 13px;
    margin: 7px 0;
}

.subject-item button,
.exam-item button {
    margin-top: 12px;
    border: none;
    background: #eeeafd;
    color: #7865bb;
    padding: 7px 12px;
    border-radius: 7px;
    cursor: pointer;
}

.priority {
    font-weight: 700;
}

.empty-message {
    color: #aaa5b8;
    font-size: 14px;
}

@media (max-width: 650px) {
    .subject-section,
    .exam-section {
        padding: 18px;
    }
}
`;

document.head.appendChild(extraStyle);


// ======================================
// SUBJECT MANAGEMENT
// ======================================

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

document.querySelector(".welcome").after(subjectSection);


// SAVE SUBJECTS

function saveSubjects() {
    localStorage.setItem(
        "studyBuddySubjects",
        JSON.stringify(subjects)
    );
}


// DISPLAY SUBJECTS

function displaySubjects() {

    const list = document.getElementById("subjectList");

    list.innerHTML = "";

    if (subjects.length === 0) {
        list.innerHTML =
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

        const remove = document.createElement("button");
        remove.textContent = "Remove Subject";

        remove.addEventListener("click", () => {
            subjects.splice(index, 1);
            saveSubjects();
            displaySubjects();
        });

        item.append(name, difficulty, remove);
        list.appendChild(item);
    });

    document.querySelector(".stat-card h2").textContent =
        subjects.length;
}


// ADD SUBJECT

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

        if (!name || !difficulty) return;

        const exists = subjects.some(
            subject =>
                subject.name.toLowerCase() === name.toLowerCase()
        );

        if (exists) {
            alert("This subject already exists!");
            return;
        }

        subjects.push({ name, difficulty });

        saveSubjects();
        displaySubjects();

        this.reset();
    }
);


// ======================================
// EXAM PLANNER
// ======================================

const examSection = document.createElement("section");

examSection.className = "exam-section";

examSection.innerHTML = `
    <h3>Exam Planner</h3>

    <p class="empty-message">
        Add your upcoming examinations and track your deadlines.
    </p>

    <form class="exam-form" id="examForm">

        <input
            type="text"
            id="examName"
            placeholder="Exam name"
            required
        >

        <input
            type="text"
            id="examSubject"
            placeholder="Subject"
            required
        >

        <input
            type="date"
            id="examDate"
            required
        >

        <select id="examPriority" required>
            <option value="">Select priority</option>
            <option value="Low">Low Priority</option>
            <option value="Medium">Medium Priority</option>
            <option value="High">High Priority</option>
        </select>

        <button type="submit">+ Add Exam</button>

    </form>

    <div class="exam-list" id="examList"></div>
`;

subjectSection.after(examSection);


// GET TODAY'S DATE

function getToday() {

    const today = new Date();

    const year = today.getFullYear();

    const month = String(
        today.getMonth() + 1
    ).padStart(2, "0");

    const day = String(
        today.getDate()
    ).padStart(2, "0");

    return `${year}-${month}-${day}`;
}


// PREVENT PAST EXAM DATES

document.getElementById("examDate").min = getToday();


// SAVE EXAMS

function saveExams() {

    localStorage.setItem(
        "studyBuddyExams",
        JSON.stringify(exams)
    );
}


// CALCULATE DAYS REMAINING

function daysRemaining(dateString) {

    const [year, month, day] = dateString
        .split("-")
        .map(Number);

    const examDate = Date.UTC(
        year,
        month - 1,
        day
    );

    const today = new Date();

    const todayDate = Date.UTC(
        today.getFullYear(),
        today.getMonth(),
        today.getDate()
    );

    return Math.round(
        (examDate - todayDate) / 86400000
    );
}


// DISPLAY EXAMS

function displayExams() {

    const list = document.getElementById("examList");

    list.innerHTML = "";

    exams.sort(
        (a, b) => a.date.localeCompare(b.date)
    );

    if (exams.length === 0) {
        list.innerHTML =
            '<p class="empty-message">No exams added yet.</p>';
    }

    exams.forEach((exam, index) => {

        const item = document.createElement("div");

        item.className = "exam-item";

        const name = document.createElement("h4");
        name.textContent = exam.name;

        const subject = document.createElement("p");
        subject.textContent = "Subject: " + exam.subject;

        const date = document.createElement("p");
        date.textContent = "Date: " + exam.date;

        const priority = document.createElement("p");
        priority.className = "priority";
        priority.textContent = "Priority: " + exam.priority;

        const remaining = document.createElement("p");

        const days = daysRemaining(exam.date);

        if (days === 0) {
            remaining.textContent = "Exam is today!";
        } else if (days > 0) {
            remaining.textContent =
                days + " days remaining";
        } else {
            remaining.textContent = "Exam date has passed";
        }

        const remove = document.createElement("button");

        remove.textContent = "Remove Exam";

        remove.addEventListener("click", () => {

            exams.splice(index, 1);

            saveExams();
            displayExams();
        });

        item.append(
            name,
            subject,
            date,
            priority,
            remaining,
            remove
        );

        list.appendChild(item);
    });

    // UPDATE UPCOMING EXAM COUNT

    const upcomingCount = exams.filter(
        exam => daysRemaining(exam.date) >= 0
    ).length;

    document.querySelectorAll(".stat-card h2")[1]
        .textContent = upcomingCount;
}


// ADD EXAM

document.getElementById("examForm").addEventListener(
    "submit",
    function(event) {

        event.preventDefault();

        const name = document.getElementById(
            "examName"
        ).value.trim();

        const subject = document.getElementById(
            "examSubject"
        ).value.trim();

        const date = document.getElementById(
            "examDate"
        ).value;

        const priority = document.getElementById(
            "examPriority"
        ).value;

        if (!name || !subject || !date || !priority) {
            return;
        }

        if (date < getToday()) {
            alert("Please select a future date or today's date.");
            return;
        }

        exams.push({
            name,
            subject,
            date,
            priority
        });

        saveExams();
        displayExams();

        this.reset();

        document.getElementById("examDate").min = getToday();
    }
);


// ======================================
// LOAD SAVED DATA
// ======================================

displaySubjects();
displayExams();

// ======================================
// STUDY BUDDY SCHEDULER
// AVAILABILITY MANAGER
// ======================================

// LOAD SAVED AVAILABILITY

let availability = JSON.parse(
    localStorage.getItem("studyBuddyAvailability") || "[]"
);


// ======================================
// AVAILABILITY DESIGN
// ======================================

const availabilityStyle = document.createElement("style");

availabilityStyle.textContent = `
.availability-section {
    background: white;
    padding: 28px;
    border-radius: 17px;
    border: 1px solid #eeeaf5;
    margin: 25px 0;
}

.availability-form {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin: 20px 0;
}

.availability-form select,
.availability-form input {
    padding: 12px;
    border: 1px solid #e5e0ef;
    border-radius: 9px;
    font-family: inherit;
    flex: 1;
    min-width: 130px;
    background: white;
}

.availability-form button {
    background: #7865bb;
    color: white;
    border: none;
    padding: 12px 20px;
    border-radius: 9px;
    cursor: pointer;
    font-weight: 600;
}

.availability-list {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
    gap: 14px;
    margin-top: 20px;
}

.availability-item {
    background: #f8f6fd;
    padding: 18px;
    border-radius: 12px;
}

.availability-item h4 {
    margin-bottom: 9px;
}

.availability-item p {
    color: #827b98;
    font-size: 13px;
    margin: 7px 0;
}

.availability-item button {
    margin-top: 12px;
    border: none;
    background: #eeeafd;
    color: #7865bb;
    padding: 7px 12px;
    border-radius: 7px;
    cursor: pointer;
}
`;

document.head.appendChild(availabilityStyle);


// ======================================
// CREATE AVAILABILITY SECTION
// ======================================

const availabilitySection = document.createElement("section");

availabilitySection.className = "availability-section";

availabilitySection.innerHTML = `
    <h3>My Weekly Availability</h3>

    <p class="empty-message">
        Add the days and hours when you are free to study.
    </p>

    <form class="availability-form" id="availabilityForm">

        <select id="availableDay" required>
            <option value="">Select day</option>
            <option value="Monday">Monday</option>
            <option value="Tuesday">Tuesday</option>
            <option value="Wednesday">Wednesday</option>
            <option value="Thursday">Thursday</option>
            <option value="Friday">Friday</option>
            <option value="Saturday">Saturday</option>
            <option value="Sunday">Sunday</option>
        </select>

        <input
            type="time"
            id="startTime"
            required
        >

        <input
            type="time"
            id="endTime"
            required
        >

        <button type="submit">+ Add Free Time</button>

    </form>

    <div class="availability-list" id="availabilityList"></div>
`;

examSection.after(availabilitySection);


// ======================================
// SAVE AVAILABILITY
// ======================================

function saveAvailability() {

    localStorage.setItem(
        "studyBuddyAvailability",
        JSON.stringify(availability)
    );
}


// ======================================
// DISPLAY AVAILABILITY
// ======================================

function displayAvailability() {

    const list = document.getElementById(
        "availabilityList"
    );

    list.innerHTML = "";

    if (availability.length === 0) {

        list.innerHTML =
            '<p class="empty-message">No free hours added yet.</p>';

        return;
    }

    const days = [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday"
    ];

    availability.sort(
        (a, b) =>
            days.indexOf(a.day) - days.indexOf(b.day)
            || a.start.localeCompare(b.start)
    );

    availability.forEach((slot, index) => {

        const item = document.createElement("div");

        item.className = "availability-item";

        const day = document.createElement("h4");
        day.textContent = slot.day;

        const time = document.createElement("p");

        time.textContent =
            slot.start + " - " + slot.end;

        const remove = document.createElement("button");

        remove.textContent = "Remove Slot";

        remove.addEventListener("click", () => {

            availability.splice(index, 1);

            saveAvailability();

            displayAvailability();
        });

        item.append(day, time, remove);

        list.appendChild(item);
    });
}


// ======================================
// ADD AVAILABLE TIME
// ======================================

document.getElementById("availabilityForm").addEventListener(
    "submit",
    function(event) {

        event.preventDefault();

        const day = document.getElementById(
            "availableDay"
        ).value;

        const start = document.getElementById(
            "startTime"
        ).value;

        const end = document.getElementById(
            "endTime"
        ).value;

        if (!day || !start || !end) {
            return;
        }

        // CHECK TIME ORDER

        if (start >= end) {

            alert(
                "Ending time must be later than starting time!"
            );

            return;
        }

        // CHECK OVERLAPPING SLOTS

        const overlap = availability.some(slot => {

            return slot.day === day &&
                start < slot.end &&
                end > slot.start;
        });

        if (overlap) {

            alert(
                "This time overlaps with an existing slot!"
            );

            return;
        }

        // SAVE NEW SLOT

        availability.push({
            day: day,
            start: start,
            end: end
        });

        saveAvailability();

        displayAvailability();

        this.reset();
    }
);


// ======================================
// LOAD SAVED AVAILABILITY
// ======================================

displayAvailability();

### Step 3: Commit your changes

Click **Commit changes** and confirm.

### Step 4: Test the Availability Manager

Open your published website and try adding these sample entries:

<box border radius="lg" padding={3} gap={2}>
  **Sample weekly availability**
  | Day | Starting | Ending |
  |---|---|---|
  | Monday | 6:00 PM | 8:00 PM |
  | Wednesday | 6:00 PM | 8:00 PM |
  | Friday | 5:00 PM | 7:00 PM |
  | Saturday | 9:00 AM | 12:00 PM |
</box>

Check whether:

- You can add multiple days.
- You can add multiple time slots.
- Overlapping time slots are rejected.
- You can remove a time slot.
- Your availability remains saved after refreshing.

---

## Our project progress

<box border radius="lg" padding={3} gap={3}>
  <title size="lg">Study Buddy Scheduler</title>
  <row justify="between">
    <text color="secondary" size="sm">Development components</text>
    **3 of 6 major components**
  </row>
  <box background="surface-tertiary" height="9px" radius="full" clip>
    <box background="#8B79C9" height="9px" width="50%" radius="full"/>
  </box>
  <divider color="subtle"/>
  <row align="center" justify="between">
    Subject Management
    <badge color="success">Built</badge>
  </row>
  <row align="center" justify="between">
    Exam Planner
    <badge color="success">Built</badge>
  </row>
  <row align="center" justify="between">
    Availability Manager
    <badge color="success">Code added</badge>
  </row>
  <row align="center" justify="between">
    Automatic Timetable
    <badge color="warning">Next</badge>
  </row>
  <row align="center" justify="between">
    Progress Tracking
    <badge>Pending</badge>
  </row>
  <row align="center" justify="between">
    Adaptive Rescheduling
    <badge>Pending</badge>
  </row>
</box>

*This is a feature-development checklist, not a verified completion percentage. We still need to test the new code.*

**Our next major milestone is the Automatic Timetable Generator.** This is the heart of the project: it will combine examination dates, subject difficulty and weekly availability to create a personalized study timetable.

First, let's make sure the Availability Manager works correctly!
