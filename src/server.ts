import express, {Request, Response} from 'express';
const app = express();
const port = 5000;
import dotenv from 'dotenv';
import path from 'path';
dotenv.config({ path: path.join(process.cwd(), '.env') });

app.use(express.json());
import {Pool} from 'pg';

//DB Connection
const pool = new Pool({
  connectionString: process.env.CONNECTION_STR,
})
const initDB = async ()=> {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      email VARCHAR(100) NOT NULL UNIQUE,
      age INT NOT NULL,
      phone VARCHAR(15),
      address TEXT,
      created_at TIMESTAMP DEFAULT NOW(),
      updated_at TIMESTAMP DEFAULT NOW()
    );
  `)
  await pool.query(`
    CREATE TABLE IF NOT EXISTS todos (
    id SERIAL PRIMARY KEY,
    user_id INT REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    completed BOOLEAN DEFAULT FALSE,
    due_date DATE,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
    );
  `)
}
initDB().then(()=> console.log("DB Initialized")).catch(err=> console.log(err));

app.get('/', (req: Request, res: Response) => {
  res.send('Hello World! I am asraful Islam');
});

app.post('/', (req, res) => {
    res.status(200).json({
        success: true,
            message: "Data received successfully",
        data: req.body
    });
    console.log(req.body);
});

app.listen(port, () => {
  console.log(`Server is running at website: http://localhost:${port}`);
});