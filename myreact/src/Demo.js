import React from "react";

function greet(){
    console.log("Welcome");
}
function execute(fn){
    fn();
}
execute(greet());
// map
const number=[1,2,3];
// const newno=number.map(function(n){
//     return n*2;
// });
// const newno=number.map(n=>n*2); // =><li>{n}</li>

console.log(newno);

// filter
const newno=number.filter((n=>n%2==0));
const n=[...number,5];
