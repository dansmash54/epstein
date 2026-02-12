const epstein = document.getElementById("epstein");
const zelenski = document.getElementById("zelenski");

document.addEventListener("keydown", function (event) {
  jump();
});

function jump() {
  //   epstein.classList.add("jump");
  if (epstein.classList != "jump") {
    epstein.classList.add("jump");
  }
  setTimeout(function () {
    epstein.classList.remove("jump");
  }, 300);
}

let isAlive = setInterval(function () {
  let epsteinTop = parseInt(
    window.getComputedStyle(epstein).getPropertyValue("top"),
  );
  let zelenskiLeft = parseInt(
    window.getComputedStyle(zelenski).getPropertyValue("left"),
  );

  if (zelenskiLeft < 50 && zelenskiLeft > 0 && epsteinTop >= 140) {
    alert("YOU WAS FUCKED!!!");
  }
});
