let age = document.getElementById("age");
let male = document.querySelector(".male");
let female = document.querySelector(".female");
let radio = document.querySelector("input");
let weight = document.getElementById("weight");
let height = document.getElementById("height");
let btn = document.querySelector(".click");
let inp = document.querySelector("input");
let bmr = document.querySelector(".bmr");
let little = document.querySelector(".little");
let Lightly = document.querySelector(".Lightly");
let Moderately = document.querySelector(".Moderately");
let Very = document.querySelector(".Very");

male.onclick = function () {
  if (age.value != "" && weight.value != "" && height.value != "") {
    bmr.innerHTML = `Basal Metabolic Rate (BMR) : ${Math.trunc(+weight.value * 10 + 6.25 * +height.value - +age.value * 5 + 5)} `;
    little.onclick = function () {
      little.innerHTML = `${Math.trunc(+weight.value * 10 + 6.25 * +height.value - +age.value * 5 + 5 * 1.2)}`;
    };
    Lightly.onclick = function () {
      Lightly.innerHTML = `${Math.trunc(+weight.value * 10 + 6.25 * +height.value - +age.value * 5 + 5 * 1.375)}`;
    };
    Moderately.onclick = function () {
      Moderately.innerHTML = `${Math.trunc(+weight.value * 10 + 6.25 * +height.value - +age.value * 5 + 5 * 1.55)}`;
    };
    Very.onclick = function () {
      Very.innerHTML = `${Math.trunc(+weight.value * 10 + 6.25 * +height.value - +age.value * 5 + 5 * 1.725)}`;
    };
  } else {
    bmr.innerHTML = `Basal Metabolic Rate (BMR) : NO DATA`;
  }
};
female.onclick = function () {
  if (age.value != "" && weight.value != "" && height.value != "") {
    bmr.innerHTML = `Basal Metabolic Rate (BMR) : ${Math.trunc(+weight.value * 10 + 6.25 * +height.value - +age.value * 5 - 161)} `;
    little.onclick = function () {
      little.innerHTML = `${Math.trunc(+weight.value * 10 + 6.25 * +height.value - +age.value * 5 - 161 * 1.2)}`;
    };
    Lightly.onclick = function () {
      Lightly.innerHTML = `${Math.trunc(+weight.value * 10 + 6.25 * +height.value - +age.value * 5 - 161 * 1.375)}`;
    };
    Moderately.onclick = function () {
      Moderately.innerHTML = `${Math.trunc(+weight.value * 10 + 6.25 * +height.value - +age.value * 5 - 161 * 1.55)}`;
    };
    Very.onclick = function () {
      Very.innerHTML = `${Math.trunc(+weight.value * 10 + 6.25 * +height.value - +age.value * 5 - 161 * 1.725)}`;
    };
  } else {
    bmr.innerHTML = `Basal Metabolic Rate (BMR) : NO DATA`;
  }
};

