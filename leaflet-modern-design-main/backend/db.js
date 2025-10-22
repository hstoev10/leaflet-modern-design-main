import mysql from "mysql2/promise";

const db = await mysql.createConnection({
  host: "localhost",
  user: "root",              // промени ако имаш друг потребител
  password: "",              // или сложи паролата ти за MySQL
  database: "driving_leaflets"
});

console.log("✅ Database connected successfully!");
export default db;
