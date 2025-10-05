let A = true;
let B = true;
let C = false;

let resultadoA = (A && B) || (!A && B) || (A && !B);
let resultadoB = (A || B) && A && C;
let resultadoC = A || (C && B && !(A && !B)) || (!(C && B) && A && !B);

alert("a) " + resultadoA + " b) " + resultadoB + " c) " + resultadoC);
