let person = {};
const output = document.getElementById("output");

function addData() {
  person.name = document.getElementById("name").value;
  person.fatherName = document.getElementById("Fname").value;
  person.email = document.getElementById("email").value;
  person.id = document.getElementById("rollNo").value;
  person.batch = document.getElementById("batch").value;

  if (person.name && person.fatherName && person.email && person.id && person.batch) {
    alert("Your Data submitted successfully ✔");

    output.textContent = JSON.stringify(person, null, 2); // show data properly
    output.style.display = "block";
  } else {
    alert("Please fill out all fields ❌");
    output.style.display = "none";
  }
}

function showKeys() {
  output.textContent = Object.keys(person).join(", ");
  output.style.display = "block";
}

function showValues() {
  output.textContent = Object.values(person).join(", ");
  output.style.display = "block";
}

// let persons = [];

// document.getElementById("showData").addEventListener("click", (e) => {
//   e.preventDefault();

//   const name = document.getElementById("name").value;
//   const age = document.getElementById("email").value;
//   const stdId = document.getElementById("rollNo").value;
//   const fatherName = document.getElementById("Fname").value;
//   const batch = document.getElementById("batch").value;
//   const output = document.getElementById("output");

//   if (name && age && stdId && fatherName && batch) {
//     const student = { name, age, stdId, fatherName, batch };
//     persons.push(student);
//     alert("Your form submitted successfully ✔");
//     document.getElementById("stdForm").reset();
//     output.style.display = "block";
//     output.innerHTML = `<pre>${JSON.stringify(persons, null, 2)}</pre>`;
//   } else {
//     alert("Please fill out all fields ❌");
//   }
// })
// document.getElementById("showKeys").addEventListener("click", function () {
//   const output = document.getElementById("output");

//     const keys = Object.keys(persons[0]);
//     output.style.display = "block";
//     output.innerHTML = `<pre>${JSON.stringify(keys, null, 2)}</pre>`;
// });
// document.getElementById("showValues").addEventListener("click", function () {
//   const output = document.getElementById("output");

//     const keys = Object.values(persons[0]);
//     output.style.display = "block";
//     output.innerHTML = `<pre>${JSON.stringify(keys, null, 2)}</pre>`;
// });


