// Data storage: array of objects
let students = [];

const studentForm = document.getElementById('student-form');
const tableBody = document.getElementById('table-body');
const errorDiv = document.getElementById('error-message');

// Live clock
setInterval(() => {
    const now = new Date();
    document.getElementById('live-clock').innerText = now.toLocaleTimeString();
}, 1000);

// Heading color animation
setInterval(() => {
    const title = document.getElementById('animated-title');
    title.style.color = title.style.color === 'yellow' ? 'white' : 'yellow';
}, 2000);

// Form submission
studentForm.addEventListener('submit', function (event) {
    event.preventDefault();
    errorDiv.innerText = "";

    const name = document.getElementById('name').value.trim();
    const regNo = document.getElementById('regNo').value.trim();
    const cat = parseFloat(document.getElementById('cat').value.trim());
    const exam = parseFloat(document.getElementById('exam').value.trim());

    // Validation
    if (isNaN(cat) || isNaN(exam) || cat < 0 || cat > 30 || exam < 0 || exam > 70) {
        errorDiv.innerText = "Invalid marks! CAT must be 0-30 and Exam must be 0-70.";
        return;
    }

    const total = cat + exam;
    const grade = calculateGrade(total);

    const student = { name, regNo, cat, exam, total, grade };
    students.push(student);
    updateTable();
    studentForm.reset();
});

// Grade calculation
function calculateGrade(total) {
    if (total >= 70) return 'A';
    if (total >= 60) return 'B';
    if (total >= 50) return 'C';
    if (total >= 40) return 'D';
    return 'F';
}

// Prevent HTML injection from typed names
function escapeHTML(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

// Update table and stats
function updateTable() {
    tableBody.innerHTML = "";

    let totalMarksSum = 0;
    let passes = 0;
    let fails = 0;

    const topScore = students.length > 0 ? Math.max(...students.map(s => s.total)) : 0;

    students.forEach((student, index) => {
        const row = document.createElement('tr');

        if (student.total === topScore && topScore > 0) {
            row.classList.add('top-performer');
        }

        row.innerHTML = `
            <td>${escapeHTML(student.name)}</td>
            <td>${escapeHTML(student.regNo)}</td>
            <td>${student.cat}</td>
            <td>${student.exam}</td>
            <td>${student.total}</td>
            <td>${student.grade}</td>
            <td><button onclick="deleteStudent(${index})" style="background-color:#e74c3c; width:auto;">Delete</button></td>
        `;
        tableBody.appendChild(row);

        totalMarksSum += student.total;
        student.total >= 40 ? passes++ : fails++;
    });

    const avg = students.length > 0 ? (totalMarksSum / students.length).toFixed(2) : 0;
    document.getElementById('class-avg').innerText = avg;
    document.getElementById('pass-count').innerText = passes;
    document.getElementById('fail-count').innerText = fails;
}

// Sort feature
document.getElementById('sort-button').addEventListener('click', () => {
    students.sort((a, b) => b.total - a.total);
    updateTable();
});

// Delete feature
function deleteStudent(index) {
    students.splice(index, 1);
    updateTable();
}