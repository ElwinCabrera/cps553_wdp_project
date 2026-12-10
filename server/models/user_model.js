const conn = require("./db_connect")
const bcrypt = require("bcrypt")


class UserModel {

    static async findById(userId){
        let sql = "SELECT * FROM user WHERE user_id = ? ;"
        let userQueryResp = await conn.query(sql, [userId])
        //TODO: maybe check if array is null/empty before returning ?
        return userQueryResp[0]
    }

    static async findByUsername(username){
        let sql = `SELECT * FROM user WHERE username = ? ;`;
        let userQueryResp = await conn.query(sql, [username])
        //TODO: maybe check if array is null/empty before returning ?
        return userQueryResp[0]
    }

    static async findAll(){
        let sql = `SELECT * FROM user;`;
        return await conn.query(sql);
    }

    static async create(data){
        console.log("model got " +data);
        let queryResp = await this.findByUsername(data.username);
        if(queryResp) throw Error("Username already in use, try again");

        let hashedPassword = await bcrypt.hash(data.password, 10);

        let sql = `
            INSERT INTO user (username, first_name, last_name, password_hash)
            VALUES (?, ?, ?, ?) ;
        `;

        

        queryResp = await conn.query(sql, [data.username, data.first_name, data.last_name, hashedPassword])
        
        return queryResp.insertId;

        // userQueryResp = await this.findByUsername(data.username)
        // return userQueryResp;
    }

    static async update(userId, username, firstName, lastName){
        if(!userId) throw Error("id cannot be empty or null!");
        if(!firstName || !lastName) throw Error("First or last name cannot be empty or null")
        let queryUser = this.findByUsername(username);
        if(!queryUser) throw Error("Could not find user by its username");

        let sql = `UPDATE user SET username = ?, first_name = ?, last_name = ? WHERE user_id = ?`

        let queryResult = await conn.query(sql, [username, firstName, lastName, userId])
        return queryResult.affectedRows > 0
    }

    static async deleteById(userId){
        let sql =  `DELETE FROM user WHERE id = ?`
        await conn.query(sql, [userId]);
    }

    static async deleteByUsername(username){
        let sql =  `DELETE FROM user WHERE username = ?`
        await conn.query(sql, [username]);
    }


    static async validateLogin(data) {
        let userQueryResp = await UserModel.findByUsername(data.username);
        if(!userQueryResp) throw Error("username does not exist");

        console.log("user model got " + data.username + " and " + userQueryResp.password_hash)

        let match = await bcrypt.compare(data.password, userQueryResp.password_hash)
        console.log("finished comparing passwords: " + match)
        if(!match) throw Error("Password incorrect!");

        return userQueryResp;
    }

}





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

// createTable();

module.exports = { UserModel, createTable }