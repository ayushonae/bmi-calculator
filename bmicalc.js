const form = document.querySelector("form");

const memeBtn = document.querySelector("#meme-btn");

let memeURL = "";

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const height = parseInt(document.querySelector("#height").value);

  const weight = parseInt(document.querySelector("#weight").value);

  const results = document.querySelector("#results");

  if (height < 0 || isNaN(height)) {
    results.innerHTML = "Please give valid height";
  } else if (weight < 0 || isNaN(weight)) {
    results.innerHTML = "Please give valid weight";
  } else {
    const bmi = (weight / ((height * height) / 10000)).toFixed(2);

    results.innerHTML = `<span>${bmi}</span>`;

    if (bmi < 18.6) {
      memeURL = "./images/underweight.jpg";
    } else if (bmi <= 24.9) {
      memeURL = "./images/normal.jpg";
    } else {
      memeURL = "./images/overweight.jpg";
    }

    memeBtn.style.display = "block";
  }
});

memeBtn.addEventListener("click", function () {
  window.open(memeURL, "_blank");
});

const buttons = document.querySelectorAll(".box");

const body = document.querySelector("body");

buttons.forEach((box) => {
  box.addEventListener("click", (e) => {
    body.style.backgroundColor = e.target.id;
  });
});
