// Array of student enrollment objects
const enrollments = [
    { studentName: "Arun", rollNumber: "101", courseName: "JavaScript", department: "CSE", status: "Enrolled" },
    { studentName: "Priya", rollNumber: "102", courseName: "React JS", department: "CSE", status: "Enrolled" },
    { studentName: "Kumar", rollNumber: "103", courseName: "JavaScript", department: "CSE", status: "Pending" },
    { studentName: "Divya", rollNumber: "104", courseName: "Python", department: "IT", status: "Enrolled" },
    { studentName: "Ravi", rollNumber: "105", courseName: "Python", department: "IT", status: "Enrolled" },
    { studentName: "Meena", rollNumber: "106", courseName: "HTML", department: "ECE", status: "Enrolled" }
];

// Get HTML elements
const departmentSelect = document.getElementById("department");
const studentRecords = document.getElementById("studentRecords");
const courseDetails = document.getElementById("courseDetails");
const totalCount = document.getElementById("totalCount");

// Display filtered student records
function displayStudents() {

    const selectedDepartment = departmentSelect.value;

    // Using filter() to filter students by department
    const filteredStudents = enrollments.filter(student =>
        selectedDepartment === "All" ||
        student.department === selectedDepartment
    );

    studentRecords.innerHTML = "";

    filteredStudents.forEach(student => {
        studentRecords.innerHTML += `
            <div class="student">
                Name: ${student.studentName} |
                Roll Number: ${student.rollNumber} |
                Course: ${student.courseName} |
                Department: ${student.department} |
                Status: ${student.status}
            </div>
        `;
    });

    if (filteredStudents.length === 0) {
        studentRecords.innerHTML = "No student records found.";
    }

    
    // Using map() to display JavaScript student names
    const jsStudents = filteredStudents
        .filter(student => student.courseName === "JavaScript")
        .map(student => student.studentName);

    courseDetails.innerHTML =
        "JavaScript Students: " +
        (jsStudents.length > 0 ? jsStudents.join(", ") : "None");

    // Using reduce() to count enrolled JavaScript students
    const enrolledCount = filteredStudents.reduce((count, student) => {
        if (student.courseName === "JavaScript" &&
            student.status === "Enrolled") {
            return count + 1;
        }
        return count;
    }, 0);

    totalCount.innerHTML =
        "Total Enrolled in JavaScript: " + enrolledCount;
}

// Update records when department changes
departmentSelect.addEventListener("change", displayStudents);

// Display all records initially
displayStudents();
