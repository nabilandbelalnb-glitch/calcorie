let name1 = document.getElementById("name");
let pass = document.getElementById("pass1");
let email = document.getElementById("email");
let error = document.querySelector(".error");
let sub = document.querySelector(".sub");

/* FORM VALIDATION */

sub.onclick = function () {
  if (name1.value == "") {
    error.innerHTML = `Please Enter Your Name`;
  } else if (email.value == "") {
    error.innerHTML = `Please Enter Your Email`;
  } else if (pass.value == "") {
    error.innerHTML = `Please Enter Your Password`;
  }

  localStorage.name = name1.value;
  localStorage.email = email.value;
  localStorage.pass = pass.value;
};

name1.onkeyup = function () {
  if (name1.value.length >= 15) {
    error.innerHTML = `the max length is 15`;
  }
};

email.onkeyup = function () {
  if (email.value.length >= 35) {
    error.innerHTML = `the max length is 35`;
  }
};

function sendMail() {
  var params = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    password: document.getElementById("pass1").value,
  };

  const serviceID = "service_di6bbt8";
  const templateID = "template_ivp1vti";

  email
    .send(serviceID, templateID, params)
    .then((res) => {
      document.getElementById("name").value = "";
      document.getElementById("email").value = "";
      document.getElementById("pass1").value = "";
      console.log(res);
      alert("Your message sent successfully!!");
    })
    .catch((err) => console.log(err));
}
