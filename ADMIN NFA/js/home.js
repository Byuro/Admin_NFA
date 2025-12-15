const canvas = document.getElementById("attendanceChart");
const ctx = canvas.getContext("2d");


const data = [70, 15, 10, 5];
const colors = ["#20c997", "#f1c40f", "#ff6b6b", "#5b8cff"];


let total = data.reduce((a, b) => a + b, 0);
let startAngle = 0;


canvas.width = 160;
canvas.height = 160;


const centerX = canvas.width / 2;
const centerY = canvas.height / 2;
const radius = 60;


for (let i = 0; i < data.length; i++) {
let sliceAngle = (data[i] / total) * 2 * Math.PI;


ctx.beginPath();
ctx.moveTo(centerX, centerY);
ctx.arc(centerX, centerY, radius, startAngle, startAngle + sliceAngle);
ctx.fillStyle = colors[i];
ctx.fill();


startAngle += sliceAngle;
}


// inner hole
ctx.beginPath();
ctx.arc(centerX, centerY, 30, 0, 2 * Math.PI);
ctx.fillStyle = "#fff";
ctx.fill();