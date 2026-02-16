// Get the canvas
const canvas = document.querySelector(".myCanvas");
// Set the canvas width and height with the window viewport
const width = (canvas.width = window.innerWidth);
const height = (canvas.height = window.innerHeight);
// Tell vscode we're handling CanvasRenderingContext2D for autocomplete
/** @type {CanvasRenderingContext2D} */
const ctx = canvas.getContext("2d");
// Draw background
ctx.fillStyle = "black";
ctx.fillRect(0, 0, width, height);
ctx.translate(width / 2, height / 2);

// Game title with points

// Game itself
