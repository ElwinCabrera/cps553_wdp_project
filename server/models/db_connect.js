require('dotenv').config()
const mysql = require('mysql2')

const conn = mysql.createPool(
    {
        host: process.env.MYSQL_HOST,
        user: process.env.MYSQL_USER,
        password: process.env.MYSQL_PASSWORD,
        database: process.env.MYSQL_DB,
    }
)

const query = (sql, binding) => {
    return new Promise((resolve, reject) => {
        conn.query(sql, binding, (err, result) => {
            if (err) reject(err);
            resolve(result);
        });
    });
};

module.exports = {conn, query};