// import { v4 as uuidv4 } from "uuid";

// // req.body
// // destrutturazione = agira a sx dell'uguale
// // uscire dalla struttura
// // scomporre

// const req = {
//   body: {
//     name: "carlo",
//     surname: "leonardi",
//     age: 21,
//     otherField: "iouneoi",
//     address: {
//       street: "via del monte",
//       civic: 2,
//     },
//   },
// };

// // variabile obj
// const {
//   name: name2, // : alias
//   age,
//   address: { street, civic }, // : { } // ulteriore destrurazione
// } = req.body; // tutto in una riga
// // // obbligate a chiamare le variabili con il nome delle chiavi
// // :name2 è un alias di name
// console.log(street); // -> string
// console.log(name2); // "carlo" -> string
// console.log(age); // 21 -> number

// const name1 = req.body.name; // una riga per chiave
// const age1 = req.body.age; // una riga per chiave

// //
// type User = {
//   name: string;
//   surname: string;
//   id: string;
// };

// const users: User[] = [
//   {
//     id: uuidv4(),
//     name: "Carlo",
//     surname: "Leonardi",
//   },
//   {
//     id: uuidv4(),
//     name: "Mario",
//     surname: "Leonardi",
//   },
//   {
//     id: uuidv4(),
//     name: "Giacomo",
//     surname: "Leopardi",
//   },
//   {
//     id: uuidv4(),
//     name: "Gianni",
//     surname: "Celeste",
//   },
//   {
//     id: uuidv4(),
//     name: "Gigi",
//     surname: "Finizio",
//   },
//   {
//     id: uuidv4(),
//     name: "Nino",
//     surname: "D'Angelo",
//   },
// ];

// // ["mario", "carlo"]

// const usersWithOnlyName = users.map(({ name }) => name);

// const name = "Pippo";

// const user = {
//   name: name, // name,
//   surname: "Baudo",
// };

// const [
//   ,
//   {
//     address: { street: s2 },
//   },
// ] = ["pippo", { address: { street: "Via del monte" } }, "sempronio"];

// console.log(s2);

// // SPREAD OPERATOR
// // operatore di spalmamento (oggetti che array)

// const a = [2, 4, 6];
// const b = [3, 5];
// const [b1, b2, b3 = 14] = b;

// const c = [3, ...a, 4, 18, ...b]; // 2, 4, 6, 3, 5;

// const [x1, x2, ...xn] = c;

// const user1 = { name: "Carlo", surname: "Leonardi", id: 89127983 };
// const position = { id: 123213, role: "admin" };

// const all = {
//   fullname: "iosmwm",
//   ...user1,
//   ...position,
//   id: 2187312,
// };

// const { id, surname, ...ot } = all;

// let prop = "nome";
// let { name: valore } = { nome: "Giulia" };

const arr = [
  { name: "Mario", surname: "Merola", address: { name: "via del monte" } },
  { name: "Giovanni", surname: "Paolo", address: { name: "via del monte" } },
  { name: "Carlo", surname: "Leonardi", address: { name: "via del monte" } },
];

// const x = arr.map((item) => item.name);
const x = arr.map(
  ({ name: nameOfPerson, address: { name: nameOfStreet } }) =>
    nameOfPerson + " " + nameOfStreet
);
// ["Mario", "Giovanni", "Carlo"]

// assegnazione {} = {}
// funzioni anonime  item => item.name -> {name}
