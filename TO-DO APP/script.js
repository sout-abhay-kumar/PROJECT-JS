const submitBtn = document.getElementById("submitForm");

submitBtn.addEventListener("click", function () {
  let element = document.getElementById("form-title").value;
  let element1 = document.getElementById("form-description").value;
  let element2 = document.getElementById("form-date");
  console.log(element);
  console.log(element1);
  if (element2.value === "") {
    const today = new Date();
    const formattedDate = today.toISOString().split("T")[0]; // "YYYY-MM-DD"
    // Set value to the date input field
    element2.value = formattedDate;
    console.log(element2.value);
  } else {
    console.log(element2.value);
  }

  const obj = { title: element, description: element1, date: element2.value };
  localStorage.setItem("todo", JSON.stringify(obj));
  const data = JSON.parse(localStorage.getItem("todo"));
  let card = document.getElementById("to-do-cards");
  if (data) {
    document.getElementById("cardTitle").textContent = data.title;
    document.getElementById("cardDescription").textContent = data.description;
    document.getElementById("cardDate").textContent = data.date;
    card.style.display = "block";
    card.style.padding = "40px";
  } else {
    card.style.display = "none";
  }
});

document.addEventListener("DOMContentLoaded", function () {
  const data = JSON.parse(localStorage.getItem("todo"));
  let card = document.getElementById("to-do-cards");
  if (data) {
    document.getElementById("cardTitle").textContent = data.title;
    document.getElementById("cardDescription").textContent = data.description;
    document.getElementById("cardDate").textContent = data.date;
    card.style.display = "block";
    card.style.padding = "40px";
  } else {
    card.style.display = "none";
  }
});

const deleteBtn = document.getElementById("deleteCard");

deleteBtn.addEventListener("click", function () {
  localStorage.removeItem("todo");
  let card = document.getElementById("to-do-cards");
  card.style.display = "none";
});
