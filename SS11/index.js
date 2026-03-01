// ===== DATA =====
let students = [];
let nextId = 1;

// ===== MENU =====
function showMenu() {
  return prompt(
    `===== STUDENT MANAGEMENT =====
1. Create Student
2. Read All Students
3. Filter Scholarship (GPA > 8)
4. Update Student
5. Delete Student
6. Compliance Verification
7. Academic Statistics
8. Data Normalization
0. Exit
Choose:`,
  );
}

// ===== 1. CREATE =====
function createStudent() {
  const name = prompt("Enter name:");
  const age = parseInt(prompt("Enter age:"));
  const gpa = parseFloat(prompt("Enter GPA:"));
  const status = prompt("Enter status (active/inactive):");

  if (
    !name ||
    isNaN(age) ||
    isNaN(gpa) ||
    (status !== "active" && status !== "inactive")
  ) {
    alert("Invalid input!");
    return;
  }

  students.push({
    id: nextId++,
    name,
    age,
    gpa,
    status,
  });

  alert("Student added!");
}

// ===== 2. READ =====
function readStudents() {
  if (students.length === 0) {
    alert("No students found.");
    return;
  }

  let result = "===== STUDENT LIST =====\n";
  students.forEach((s) => {
    result += `ID:${s.id} | ${s.name} | Age:${s.age} | GPA:${s.gpa} | ${s.status}\n`;
  });

  alert(result);
}

// ===== 3. FILTER =====
function filterScholarship() {
  const list = students.filter((s) => s.gpa > 8);
  let result = "===== SCHOLARSHIP STUDENTS =====\n";

  list.forEach((s) => {
    result += `${s.name} - GPA: ${s.gpa}\n`;
  });

  alert(result || "No students qualify.");
}

// ===== 4. UPDATE =====
function updateStudent() {
  const id = parseInt(prompt("Enter ID to update:"));
  const student = students.find((s) => s.id === id);

  if (!student) {
    alert("Student not found!");
    return;
  }

  const newName = prompt("New name:");
  const newGpa = parseFloat(prompt("New GPA:"));

  if (newName) student.name = newName;
  if (!isNaN(newGpa)) student.gpa = newGpa;

  alert("Updated successfully!");
}

// ===== 5. DELETE =====
function deleteStudent() {
  const id = parseInt(prompt("Enter ID to delete:"));
  students = students.filter((s) => s.id !== id);
  alert("Deleted (if ID existed).");
}

// ===== 6. COMPLIANCE =====
function compliance() {
  const hasMinor = students.some((s) => s.age < 18);
  const allActive = students.every((s) => s.status === "active");

  alert(
    `Has student under 18: ${hasMinor}
All students active: ${allActive}`,
  );
}

// ===== 7. STATISTICS =====
function statistics() {
  if (students.length === 0) {
    alert("No data.");
    return;
  }

  const total = students.reduce((sum, s) => sum + s.gpa, 0);
  const avg = total / students.length;

  alert(`Average GPA: ${avg.toFixed(2)}`);
}

// ===== 8. NORMALIZATION =====
function normalize() {
  const newList = students.map((s) => ({
    ...s,
    name: s.name.toUpperCase(),
  }));

  console.log("Normalized List:", newList);
  alert("Names converted to UPPERCASE (see console).");
}

// ===== MAIN LOOP =====
function main() {
  let running = true;

  while (running) {
    const choice = showMenu();

    switch (choice) {
      case "1":
        createStudent();
        break;
      case "2":
        readStudents();
        break;
      case "3":
        filterScholarship();
        break;
      case "4":
        updateStudent();
        break;
      case "5":
        deleteStudent();
        break;
      case "6":
        compliance();
        break;
      case "7":
        statistics();
        break;
      case "8":
        normalize();
        break;
      case "0":
        running = false;
        break;
      default:
        alert("Invalid choice!");
    }
  }
}

main();
