//JAVA DEL MINI PAINT
const canvas = document.getElementById("canvas");
const body = document.querySelector(".ayuda");
canvas.width = 600;
canvas.height = 400;

let elColor = '#000';
let lineW = 15;
let prevX = null;
let prevY = null;
let draw = false;

const ctx = canvas.getContext("2d");
ctx.lineWidth = lineW;
ctx.strokeStyle = elColor;

// Grosor del pincel(tiene texturas???)
document.getElementById("ageInputId").oninput = function () {
  lineW = this.value;
  document.getElementById("ageOutputId").innerHTML = lineW;
  ctx.lineWidth = lineW;
};

// bolitas de colores
let clrs = document.querySelectorAll(".clr");
clrs.forEach(clr => {
  clr.addEventListener("click", () => {
    ctx.strokeStyle = clr.dataset.clr;
  });
});

// Cuadrito de colores
const theInput = document.getElementById("favcolor");
theInput.addEventListener("input", function () {
  ctx.strokeStyle = theInput.value;
}, false);

// BORRARRRRRRRRR
let clearBtn = document.querySelector(".clear");
clearBtn.addEventListener("click", () => {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
});

// Guardad :)
let saveBtn = document.querySelector(".save");
saveBtn.addEventListener("click", () => {
  let data = canvas.toDataURL("image/png");
  let a = document.createElement("a");
  a.href = data;
  a.download = "arte.png";
  a.click();
});

// "Eventos" del dibujo
canvas.addEventListener("mousedown", () => draw = true);
canvas.addEventListener("mouseup", () => {
  draw = false;
  prevX = null;
  prevY = null;
});
canvas.addEventListener("mousemove", (e) => {
  if (!draw) return;

  const rect = canvas.getBoundingClientRect();
  let currentX = e.clientX - rect.left;
  let currentY = e.clientY - rect.top;

  if (prevX == null || prevY == null) {
    prevX = currentX;
    prevY = currentY;
    return;
  }

  ctx.beginPath();
  ctx.moveTo(prevX, prevY);
  ctx.lineTo(currentX, currentY);
  ctx.stroke();

  prevX = currentX;
  prevY = currentY;
});
//Profe tenga piedad porfavor, llevamos 8 horas haciendo esto en total.

//JAVA DE LOS ESTILOS
const sonicBtn=document.querySelector(".dropdown-item.sonk");
const tailsBtn=document.querySelector(".dropdown-item.tails");
const knucBtn=document.querySelector(".dropdown-item.knucl");

function setTheme(tema){
    document.body.classList.remove("theme-sonic","theme-tails","theme-knux");
    document.body.classList.add(tema);
}
sonicBtn.addEventListener("click",()=>setTheme("theme-sonic"));
tailsBtn.addEventListener("click",()=>setTheme("theme-tails"));
knucBtn.addEventListener("click",()=>setTheme("theme-knux"));

//JAVA DEL FORM
document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("commentForm");
    const commentsContainer = document.getElementById("commentsContainer");

    function createComment(nombre, mensaje, fecha = new Date().toLocaleString()) {
        let commentDiv = document.createElement("div");
        commentDiv.classList.add("comment-box");

        commentDiv.innerHTML = `
        <h5 class="text-primary">${nombre}</h5>
        <p>${mensaje}</p>
        <small class="text-muted">Publicado: ${fecha}</small>
      `;

        commentsContainer.prepend(commentDiv);
    }

    createComment("Admin", "¡Bienvenido! Sé el primero en dejar tu comentario 😊", "Publicado: Hoy");

    form.addEventListener("submit", e => {
        e.preventDefault();

        const nombre = document.getElementById("commentName").value.trim();
        const mensaje = document.getElementById("commentMessage").value.trim();

        if (nombre === "" || mensaje === "") {
            alert("⚠️ Debes completar todos los campos");
            return;
        }

        createComment(nombre, mensaje);
        form.reset();
    });
});

// footer
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", e => {
    e.preventDefault();

    let modalElement = document.getElementById("enviarModal");
    let modal = bootstrap.Modal.getOrCreateInstance(modalElement);
    modal.show();

    contactForm.reset();
});

