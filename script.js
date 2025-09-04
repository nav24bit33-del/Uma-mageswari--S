// Example student data
const student = {
  name: "uma mageswari ",
  age: 20,
  course: "Computer Science",
  grade: "A",
  photo: "https://via.placeholder.com/150"
};

// Function to update student profile dynamically
function updateProfile() {
  document.getElementById("student-name").textContent = student.name;
  document.getElementById("student-age").textContent = student.age;
  document.getElementById("student-course").textContent = student.course;
  document.getElementById("student-grade").textContent = student.grade;
  document.getElementById("student-photo").src = student.photo;

  alert("Student profile updated!");
}

// Run once on page load
window.onload = updateProfile;