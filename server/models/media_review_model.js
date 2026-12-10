const conn = require("./db_connect")

class ReviewModel {

    static async findAllByUserId(userId) {
        let sql = `SELECT * FROM review WHERE user_id = ?`
        let queryResult = await conn.query(sql, [userId])
        return queryResult; 
    }


    static async findById(reviewId, userId) {
        let sql =  `SELECT * FROM review WHERE review_id = ? AND user_id = ?`
        let queryResult = await conn.query(sql, [reviewId, userId])
        return queryResult;
    }

    static async create(userId, data){
        let sql = `
            INSERT INTO review (user_id, title, authors, genre, is_series, personal_rating, viewing_method, favorite_quote, review_or_summary)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        `;
        let values = [userId, data.title, data.authors, data.genre, data.is_series, data.personal_rating, data.viewing_method, data.favorite_quote, data.review_or_summary];
        let queryResult = await conn.query(sql, values);
        return queryResult.insertId;
    }

    static async update(reviewId, userId, data){
        let sql = `UPDATE review SET title=?, authors=?, genre=?, is_series=?, personal_rating=?, viewing_method=?, favorite_quote=?, review_or_summary=? WHERE review_id=? AND user_id=?`;
        let values = [data.title, data.authors, data.genre, data.is_series, data.personal_rating, data.viewing_method, data.favorite_quote, data.review_or_summary, reviewId, userId];
        let rowsUpdated = await conn.query(sql, values);
        return rowsUpdated;
    }

    static async delete(reviewid, userId){
        let sql = 'DELETE FROM review WHERE review_id = ? AND user_id = ?';
        await conn.query(sql, [reviewid, userId])
    }

};



async function createTable(){
    let sql = `
        CREATE TABLE IF NOT EXISTS review (
	        -- Primary key
	        review_id INT AUTO_INCREMENT PRIMARY KEY NOT NULL,
	
	        -- Foreign key(s)
	        user_id INT,
	
	        -- Attributes
            title VARCHAR(255) NOT NULL,
            authors VARCHAR(255) NOT NULL,
            genre VARCHAR(255) NOT NULL,
            is_series BOOLEAN,
	        personal_rating ENUM('1', '2', '3', '4', '5'),
	        viewing_method VARCHAR(255),
	        favorite_quote VARCHAR(500),
	        review_or_summary TEXT NOT NULL, -- BLOB
	
	
	        -- Metadata
	        create_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP(),
	        update_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP() ON UPDATE CURRENT_TIMESTAMP(),
	
	        -- Constraints
	        CONSTRAINT fk_review_user FOREIGN KEY(user_id) REFERENCES user(user_id) ON DELETE SET NULL
        );
    `
    await conn.query(sql)
}

// createTable();


module.exports = { ReviewModel, createTable }