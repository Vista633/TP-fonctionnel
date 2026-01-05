/* =========================
   Partie 1 — Fonctions pures et effets de bord
   ========================= */

let counter = 0;

function add(a: number, b: number): number {
  return a + b;
}

// 2) Fonction impure 
function increment(): number {
  counter++;
  return counter;
}

// 3) Observer la différence
console.log("add(2,3) =", add(2, 3));
console.log("add(2,3) =", add(2, 3));
console.log("increment() =", increment());
console.log("increment() =", increment());

/* =========================
   Partie 2 — Immutabilité
   ========================= */

type Student = { name: string; grade: number };

const student: Student = { name: "Léo", grade: 14 };
function updateGrade(student: Student, newGrade: number): Student {
  return { ...student, grade: newGrade };
}

const updatedStudent = updateGrade(student, 18);

console.log("student =", student);
console.log("updatedStudent =", updatedStudent); 

/* =========================
   Partie 3 — Fonctions d’ordre supérieur
   ========================= */

function applyNTimes(f: (x: number) => number, n: number, x: number): number {
  if (n <= 0) return x;
  return applyNTimes(f, n - 1, f(x));
}

const double = (x: number) => x * 2;
console.log("applyNTimes(double, 3, 1) =", applyNTimes(double, 3, 1));

/* =========================
   Partie 4 — map, filter, reduce
   ========================= */

const numbers = [1, 2, 3, 4, 5, 6];

// Exercice 4.1
const result41 = numbers
  .filter((n) => n % 2 === 0)
  .map((n) => n * 2)
  .reduce((acc, n) => acc + n, 0);

console.log("Ex 4.1 =", result41); 

// Exercice 4.2 

function sum(arr: number[]): number {
  return arr.reduce((acc, n) => acc + n, 0);
}

function average(arr: number[]): number {
  return arr.length === 0 ? 0 : sum(arr) / arr.length;
}

function product(arr: number[]): number {
  return arr.reduce((acc, n) => acc * n, 1);
}

console.log("sum(numbers) =", sum(numbers)); 
console.log("average(numbers) =", average(numbers)); 
console.log("product(numbers) =", product(numbers)); 

/* =========================
   Partie 5 — Autres fonctions de liste
   ========================= */

type User = { name: string; age: number };

const users: User[] = [
  { name: "Alice", age: 25 },
  { name: "Bob", age: 15 },
  { name: "Charlie", age: 30 },
  { name: "Diana", age: 17 },
];

// Exercice 5.1 
const firstAdult = users.find((u) => u.age >= 18);
console.log("Ex 5.1 firstAdult =", firstAdult);

// Exercice 5.2 
const hasMinor = users.some((u) => u.age < 18);
const allOlderThan10 = users.every((u) => u.age > 10);
console.log("Ex 5.2 hasMinor =", hasMinor); 
console.log("Ex 5.2 allOlderThan10 =", allOlderThan10); 

// Exercice 5.3 
const names = users.map((u) => u.name);
console.log("Ex 5.3 includes Alice =", names.includes("Alice")); 
console.log("Ex 5.3 includes Eve =", names.includes("Eve")); 

// Exercice 5.4
const usersWithHobbies = [
  { name: "Alice", hobbies: ["climbing", "yoga"] },
  { name: "Bob", hobbies: ["gaming"] },
  { name: "Charlie", hobbies: ["reading", "hiking"] },
];

const allHobbiesUnique = Array.from(
  new Set(usersWithHobbies.flatMap((u) => u.hobbies))
);

console.log("Ex 5.4 allHobbiesUnique =", allHobbiesUnique);

// Exercice 5.5
const sortedByAgeAsc = [...users].sort((a, b) => a.age - b.age);
const twoYoungest = sortedByAgeAsc.slice(0, 2);

console.log("Ex 5.5 original users =", users); 
console.log("Ex 5.5 sortedByAgeAsc =", sortedByAgeAsc);
console.log("Ex 5.5 twoYoungest =", twoYoungest);

/* =========================
   Partie bonus — cas concret
   ========================= */

type UserCountry = { name: string; age: number; country: string };

const data: UserCountry[] = [
  { name: "Alice", age: 25, country: "France" },
  { name: "Bob", age: 15, country: "France" },
  { name: "Charlie", age: 30, country: "Spain" },
  { name: "Diana", age: 22, country: "France" },
];

// 1) Récupérer les adultes français
const frenchAdults = data.filter((u) => u.country === "France" && u.age >= 18);

// 2) Extraire leurs noms
const frenchAdultNames = frenchAdults.map((u) => u.name);

// 3) Les trier par âge décroissant (sans muter)
const frenchAdultsSortedDesc = [...frenchAdults].sort((a, b) => b.age - a.age);

// 4) Calculer la moyenne d’âge (reduce)
const avgAgeFrenchAdults =
  frenchAdults.length === 0
    ? 0
    : frenchAdults.reduce((acc, u) => acc + u.age, 0) / frenchAdults.length;

console.log("Bonus frenchAdults =", frenchAdults);
console.log("Bonus frenchAdultNames =", frenchAdultNames);
console.log("Bonus frenchAdultsSortedDesc =", frenchAdultsSortedDesc);
console.log("Bonus avgAgeFrenchAdults =", avgAgeFrenchAdults);

