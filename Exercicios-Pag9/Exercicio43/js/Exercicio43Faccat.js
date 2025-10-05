// Caso 1: a=1, b=2, c=3
let a = 1;
let b = 2;
let c = 3;
let mens;

if (a < b + c && b < a + c && c < a + b) {
  if (a === b && b === c) {
    mens = "Triângulo Equilátero";
  } else if (a === b || b === c || a === c) {
    mens = "Triângulo Isósceles";
  } else {
    mens = "Triângulo Escaleno";
  }
} else {
  mens = "Não é possível formar um triângulo";
}
alert("a=1, b=2, c=3 → " + mens);

// Caso 2: a=3, b=4, c=5
a = 3;
b = 4;
c = 5;

if (a < b + c && b < a + c && c < a + b) {
  if (a === b && b === c) {
    mens = "Triângulo Equilátero";
  } else if (a === b || b === c || a === c) {
    mens = "Triângulo Isósceles";
  } else {
    mens = "Triângulo Escaleno";
  }
} else {
  mens = "Não é possível formar um triângulo";
}
alert("a=3, b=4, c=5 → " + mens);

// Caso 3: a=2, b=2, c=4
a = 2;
b = 2;
c = 4;

if (a < b + c && b < a + c && c < a + b) {
  if (a === b && b === c) {
    mens = "Triângulo Equilátero";
  } else if (a === b || b === c || a === c) {
    mens = "Triângulo Isósceles";
  } else {
    mens = "Triângulo Escaleno";
  }
} else {
  mens = "Não é possível formar um triângulo";
}
alert("a=2, b=2, c=4 → " + mens);

// Caso 4: a=4, b=4, c=4
a = 4;
b = 4;
c = 4;

if (a < b + c && b < a + c && c < a + b) {
  if (a === b && b === c) {
    mens = "Triângulo Equilátero";
  } else if (a === b || b === c || a === c) {
    mens = "Triângulo Isósceles";
  } else {
    mens = "Triângulo Escaleno";
  }
} else {
  mens = "Não é possível formar um triângulo";
}
alert("a=4, b=4, c=4 → " + mens);

// Caso 5: a=5, b=3, c=3
a = 5;
b = 3;
c = 3;

if (a < b + c && b < a + c && c < a + b) {
  if (a === b && b === c) {
    mens = "Triângulo Equilátero";
  } else if (a === b || b === c || a === c) {
    mens = "Triângulo Isósceles";
  } else {
    mens = "Triângulo Escaleno";
  }
} else {
  mens = "Não é possível formar um triângulo";
}
alert("a=5, b=3, c=3 → " + mens);
