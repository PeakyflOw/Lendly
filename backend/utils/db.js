
import { pool } from "../config/database.js";

const query = (text, params) => {
    return pool.query(text, params);
};

export default query;
