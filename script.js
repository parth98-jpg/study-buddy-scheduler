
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
let completedSessions = JSON.parse(
    localStorage.getItem("completedSessions")
) || [];

let missedSessions = JSON.parse(
    localStorage.getItem("missedSessions")
) || [];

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
subjectSection.id = "subjects";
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
updateDashboardStats();
        });

        item.append(name, difficulty, remove);
        list.appendChild(item);
    });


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
        updateDashboardStats();

        this.reset();

    }
);


// ======================================
// EXAM PLANNER
// ======================================


// ======================================
// EXAM PLANNER
// ======================================

const examSection = document.createElement("section");

examSection.className = "exam-section";
examSection.id = "exams";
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

    updateDashboardStats();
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
availabilitySection.id = "availability";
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


// ======================================
// AUTOMATIC TIMETABLE GENERATOR
// ======================================

const timetableSection = document.createElement("section");

timetableSection.className = "availability-section";
timetableSection.id = "schedule";
timetableSection.innerHTML = `
    <h3>Automatic Timetable Generator</h3>

    <p class="empty-message">
        Generate a personalized weekly study timetable.
    </p>

    <button id="generateTimetable">
        Generate My Timetable
    </button>

    <div id="timetableOutput"></div>
`;

availabilitySection.after(timetableSection);


// TIMETABLE BUTTON DESIGN

const timetableButtonStyle = document.createElement("style");

timetableButtonStyle.textContent = `
    #generateTimetable {
        background: #7865bb;
        color: white;
        border: none;
        padding: 13px 22px;
        border-radius: 9px;
        cursor: pointer;
        font-weight: 600;
        margin: 15px 0;
    }

    .timetable-day {
        background: #f8f6fd;
        padding: 18px;
        border-radius: 12px;
        margin: 15px 0;
    }

    .timetable-session {
        padding: 12px;
        margin: 10px 0;
        background: white;
        border-radius: 8px;
        border-left: 4px solid #7865bb;
    }
`;

document.head.appendChild(timetableButtonStyle);


// GENERATE TIMETABLE

document.getElementById("generateTimetable")
.addEventListener("click", function() {

    const output = document.getElementById("timetableOutput");

    if (subjects.length === 0) {
        alert("Please add your subjects first!");
        return;
    }

    if (availability.length === 0) {
        alert("Please add your weekly availability first!");
        return;
    }

    const days = [
        "Monday", "Tuesday", "Wednesday",
        "Thursday", "Friday", "Saturday", "Sunday"
    ];

    const counts = {};

    subjects.forEach(subject => {
        counts[subject.name] = 0;
    });

    const timetable = [];

    function timeToMinutes(time) {
        const parts = time.split(":").map(Number);
        return parts[0] * 60 + parts[1];
    }

    function minutesToTime(minutes) {
        const hours = Math.floor(minutes / 60);
        const mins = minutes % 60;

        return String(hours).padStart(2, "0")
            + ":" + String(mins).padStart(2, "0");
    }

    function chooseSubject(previousSubject) {
// PRIORITIZE MISSED STUDY SESSIONS

const missedSubject = subjects.find(subject => {

    const missedCount = missedSessions.filter(id =>
        id.split("-").slice(1, -1).join("-") === subject.name
    ).length;

    return counts[subject.name] < missedCount;
});

if (missedSubject && missedSubject.name !== previousSubject) {
    return missedSubject;
}
        let ranked = subjects.map(subject => {

            const difficulty = {
                Easy: 1,
                Medium: 2,
                Hard: 3
            };

            const relatedExams = exams.filter(exam =>
                exam.subject.trim().toLowerCase() ===
                subject.name.trim().toLowerCase()
                && daysRemaining(exam.date) >= 0
            );

            relatedExams.sort((a, b) =>
                a.date.localeCompare(b.date)
            );

            let examScore = 0;

            if (relatedExams.length > 0) {

                const exam = relatedExams[0];

                const priority = {
                    Low: 1,
                    Medium: 2,
                    High: 3
                };

                const remaining = daysRemaining(exam.date);

                examScore =
                    priority[exam.priority] * 3
                    + Math.max(0, 14 - remaining);
            }

            // Give extra priority to subjects with missed sessions
const missedCount = missedSessions.filter(id =>
    id.split("-").slice(1, -1).join("-") === subject.name
).length;

return {
    subject: subject,
    score:
        difficulty[subject.difficulty] * 2
        + examScore
        + missedCount * 5
        - counts[subject.name] * 3
}; 
        });
        ranked.sort((a, b) => b.score - a.score);

        if (
            ranked.length > 1 &&
            ranked[0].subject.name === previousSubject
        ) {
            return ranked[1].subject;
        }

        return ranked[0].subject;
    }


    // CREATE STUDY SESSIONS

    availability.forEach(slot => {

        let current = timeToMinutes(slot.start);

        const ending = timeToMinutes(slot.end);

        let previousSubject = "";

        while (current + 60 <= ending) {

            const selected = chooseSubject(previousSubject);

            const session = {
    day: slot.day,
    subject: selected.name,
    start: minutesToTime(current),
    end: minutesToTime(current + 60),
    priority: missedSessions.filter(id =>
        id.split("-")[1] === selected.name
    ).length > 0 ? "High" : "Normal"
};

            timetable.push(session);

            counts[selected.name]++;

            previousSubject = selected.name;

            // 10-minute break between sessions
            current += 70;
        }
    });
window.currentTimetable = timetable;
    updateTodaySchedule();
    // UPDATE TODAY'S STUDY SCHEDULE PREVIEW

function updateTodaySchedule() {
    const today = new Date().toLocaleDateString("en-US", {
        weekday: "long"
    });

    const todaySessions = (window.currentTimetable || []).filter(
        session => session.day === today
    );

    const preview = document.querySelector(
        ".bottom-section .content-card:first-child p"
    );

    if (!preview) return;

    if (todaySessions.length === 0) {
        preview.textContent = "No study sessions planned for today.";
        return;
    }

    preview.innerHTML = todaySessions.map(session =>
        `<p>${session.subject} — ${session.start} to ${session.end}</p>`
    ).join("");
}
    // DISPLAY TIMETABLE

    
    // DISPLAY TIMETABLE

    output.innerHTML = "";

    if (timetable.length === 0) {
        output.innerHTML =
            "<p>No complete one-hour study sessions fit your availability.</p>";

        updateProgress();
        return;
    }

    days.forEach(day => {

        const sessions = timetable.filter(
            session => session.day === day
        );

        if (sessions.length === 0) return;

        const dayBox = document.createElement("div");
        dayBox.className = "timetable-day";

        const heading = document.createElement("h4");
        heading.textContent = day;

        dayBox.appendChild(heading);

        sessions.forEach(session => {

            const item = document.createElement("div");
            item.className = "timetable-session";

            const sessionId =
                `${session.day}-${session.subject}-${session.start}`;

            const isCompleted =
                completedSessions.includes(sessionId);

            item.innerHTML = `
                <strong>${session.subject}</strong>
                <p>${session.start} - ${session.end}</p>
                <small>Study session: 1 hour</small>
                <small>Priority: ${session.priority}</small>
            `;

            const completeButton = document.createElement("button");

            completeButton.textContent = isCompleted
                ? "Completed ✓"
                : "Mark as Completed";

            completeButton.disabled = isCompleted;

          // MARK SESSION AS COMPLETED

completeButton.addEventListener("click", () => {

    if (!completedSessions.includes(sessionId)) {
        completedSessions.push(sessionId);
    }

    // Remove from missed sessions if previously marked
    missedSessions = missedSessions.filter(
        id => id !== sessionId
    );

    localStorage.setItem(
        "completedSessions",
        JSON.stringify(completedSessions)
    );

    localStorage.setItem(
        "missedSessions",
        JSON.stringify(missedSessions)
    );

    completeButton.textContent = "Completed ✓";
    completeButton.disabled = true;

    updateProgress();
});

// MARK SESSION AS MISSED

const missedButton = document.createElement("button");

missedButton.textContent = missedSessions.includes(sessionId)
    ? "Missed ✓"
    : "Mark as Missed";

missedButton.disabled = completedSessions.includes(sessionId);

missedButton.addEventListener("click", () => {

    if (!missedSessions.includes(sessionId)) {
        missedSessions.push(sessionId);
    }

    localStorage.setItem(
        "missedSessions",
        JSON.stringify(missedSessions)
    );

    missedButton.textContent = "Missed ✓";
    missedButton.disabled = true;

});

item.appendChild(completeButton);
item.appendChild(missedButton);
            dayBox.appendChild(item);
        });

        output.appendChild(dayBox);
    });

    updateProgress();

    alert("Your weekly study timetable has been generated!");
});

// =====================================
// PROGRESS TRACKING
// =====================================

const progressSection = document.createElement("section");

progressSection.id = "progressSection";

progressSection.innerHTML = `
    <h2>My Study Progress</h2>

    <div class="progress-stats">
        <div class="progress-card">
            <h3 id="totalSessions">0</h3>
            <p>Total Sessions</p>
        </div>

        <div class="progress-card">
            <h3 id="completedCount">0</h3>
            <p>Completed</p>
        </div>

        <div class="progress-card">
            <h3 id="pendingCount">0</h3>
            <p>Pending</p>
        </div>

        <div class="progress-card">
            <h3 id="studyHours">0</h3>
            <p>Study Hours</p>
        </div>
    </div>

    <h3>Overall Completion</h3>

    <div class="progress-bar">
        <div id="progressFill"></div>
    </div>

    <p id="progressPercentage">0% completed</p>
`;

timetableSection.after(progressSection);

// Progress styles

const progressStyle = document.createElement("style");

progressStyle.textContent = `
    #progressSection {
        margin-top: 30px;
        padding: 25px;
        background: white;
        border-radius: 15px;
    }

    .progress-stats {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
        gap: 15px;
        margin: 20px 0;
    }

    .progress-card {
        background: #f3f0ff;
        padding: 18px;
        border-radius: 12px;
        text-align: center;
    }

    .progress-card h3 {
        font-size: 25px;
        margin-bottom: 5px;
        color: #6651b8;
    }

    .progress-bar {
        width: 100%;
        height: 14px;
        background: #e8e5f2;
        border-radius: 20px;
        overflow: hidden;
    }

    #progressFill {
        width: 0%;
        height: 100%;
        background: #8065d8;
        transition: width 0.3s;
    }
`;

document.head.appendChild(progressStyle);

// Update progress information


function updateProgress() {

    const currentTimetable =
        window.currentTimetable || [];

    const total = currentTimetable.length;

    const completed = completedSessions.filter(id =>
        currentTimetable.some(session =>
            id === `${session.day}-${session.subject}-${session.start}`
        )
    ).length;

    const pending = Math.max(0, total - completed);

    const percentage = total > 0
        ? Math.round((completed / total) * 100)
        : 0;

    document.getElementById("totalSessions").textContent = total;

    document.getElementById("completedCount").textContent = completed;

    document.getElementById("pendingCount").textContent = pending;

    document.getElementById("studyHours").textContent = completed;

    document.getElementById("progressFill").style.width =
        percentage + "%";

    document.getElementById("progressPercentage").textContent =
        percentage + "% completed";
}


updateProgress();


// UPDATE DASHBOARD STATISTICS

function updateDashboardStats() {

    const totalSubjects = subjects.length;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const upcomingExams = exams.filter(exam => {
        const examDate = new Date(exam.date);
        return examDate >= today;
    }).length;

    const currentTimetable =
        window.currentTimetable || [];

    const totalStudyHours = currentTimetable.length;

    const totalCompleted = completedSessions.filter(id =>
        currentTimetable.some(session =>
            id === `${session.day}-${session.subject}-${session.start}`
        )
    ).length;

    document.getElementById("totalSubjects").textContent =
        totalSubjects;

    document.getElementById("totalExams").textContent =
        upcomingExams;

    document.getElementById("totalStudyHours").textContent =
        totalStudyHours;

    document.getElementById("totalCompleted").textContent =
        totalCompleted;
}

updateDashboardStats();
// UPDATE UPCOMING EXAMS PREVIEW

function updateUpcomingExamsPreview() {
    const preview = document.querySelector(
        ".bottom-section .content-card:last-child p"
    );

    if (!preview) return;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const upcoming = exams
        .filter(exam => {
            const examDate = new Date(exam.date + "T00:00:00");
            return examDate >= today;
        })
        .sort((a, b) => new Date(a.date) - new Date(b.date));

    if (upcoming.length === 0) {
        preview.textContent = "No upcoming exams scheduled.";
        return;
    }

    preview.innerHTML = upcoming.slice(0, 3).map(exam => `
        <p>
            <strong>${exam.name}</strong> — 
            ${new Date(exam.date + "T00:00:00").toLocaleDateString()}
        </p>
    `).join("");
}

updateUpcomingExamsPreview();
// UPDATE ACTIVE SIDEBAR MENU

const navLinks = document.querySelectorAll(".sidebar nav a");

navLinks.forEach(link => {
    link.addEventListener("click", function () {

        // Remove active style from all links
        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        // Add active style to the clicked link
        this.classList.add("active");
    });
});
/* MOBILE RESPONSIVE DESIGN */

@media screen and (max-width: 768px) {

    .app-container {
        flex-direction: column;
    }

    .sidebar {
        width: 100%;
        height: auto;
        position: relative;
        padding: 15px;
    }

    .sidebar nav {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
    }

    .sidebar nav a {
        font-size: 13px;
        padding: 8px 10px;
    }

    .sidebar-bottom {
        display: none;
    }

    .main-content {
        width: 100%;
        padding: 20px 15px;
    }

    .topbar {
        flex-wrap: wrap;
        gap: 15px;
    }

    .stats {
        grid-template-columns: repeat(2, 1fr);
        gap: 12px;
    }

    .bottom-section {
        grid-template-columns: 1fr;
    }

    .welcome {
        padding: 25px 18px;
    }

    .content-card,
    .stat-card {
        width: 100%;
    }
}

@media screen and (max-width: 480px) {

    .stats {
        grid-template-columns: 1fr;
    }

    .topbar h1 {
        font-size: 24px;
    }

    .welcome h2 {
        font-size: 21px;
    }

    .sidebar nav a {
        font-size: 12px;
    }
}
