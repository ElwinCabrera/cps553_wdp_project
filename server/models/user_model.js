const conn = require("./db_connect")


async function createTable() {
    let sql = `
        CREATE TABLE IF NOT EXISTS user (
	        user_id INT AUTO_INCREMENT PRIMARY KEY NOT NULL,
	        username VARCHAR(35) NOT NULL UNIQUE,
	        first_name VARCHAR(255) NOT NULL,
	        last_name VARCHAR(255) NOT NULL,
	        password_hash VARCHAR(256) NOT NULL,
	        create_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP(),
	        update_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP() on UPDATE CURRENT_TIMESTAMP()
        );
    `;

    await conn.query(sql);
}

async function getAllUsers() {
    let sql = `SELECT * FROM User;`;
    return await conn.query(sql);
}

// const users = [
//     {
//         username: "testuser0",
//         password: "pass0"
//     },
//     {
//         username: "testuser1",
//         password: "pass1"
//     }
// ]


module.exports = { getAllUsers }