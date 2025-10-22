import db from "./db.js";

const [rows] = await db.query("SELECT COUNT(*) AS users FROM users");
console.log(rows);
            