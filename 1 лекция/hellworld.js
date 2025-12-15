"use strict";
let obj = { STR: "hello world", NUM: 15 };
let arr = [1, 3, "ttt", 5];
arr.forEach(element => {
    console.log(`elem : ${element}\n`);
});
Object.values(obj).forEach(d => {
    console.log(`obj element : ${d}`);
});
let button = document.getElementById("btn");
let textArea = document.getElementById("txta");
if (button) {
    button.addEventListener("click", e => {
        if (textArea) {
            let res = Object.values(obj).map(t => { return t; }).join("\n");
            textArea.textContent = res;
        }
        alert("click");
    });
}
console.log("hello world");
