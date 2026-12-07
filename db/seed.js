import db from "#db/client";
import { createEmployee } from "#db/queries/employees";

await db.connect();
await seedEmployees();
await db.end();
console.log("🌱 Database seeded.");

async function seedEmployees() {
const employees = [
{ name: "Alice Johnson", birthday: "1990-05-14", salary: 75000 },
{ name: "Bob Smith", birthday: "1985-11-23", salary: 82000 },
{ name: "Charlie Brown", birthday: "1992-02-10", salary: 68000 },
{ name: "Diana Prince", birthday: "1988-08-19", salary: 95000 },
{ name: "Evan Wright", birthday: "1995-07-04", salary: 62000 },
{ name: "Fiona Gallagher", birthday: "1991-12-30", salary: 71000 },
{ name: "George Miller", birthday: "1983-03-15", salary: 88000 },
{ name: "Hannah Abbott", birthday: "1994-09-22", salary: 64000 },
{ name: "Ian Malcolm", birthday: "1979-06-11", salary: 105000 },
{ name: "Julia Roberts", birthday: "1987-01-28", salary: 79000 },
];

for (const employee of employees) {
await createEmployee(employee);
}
}
