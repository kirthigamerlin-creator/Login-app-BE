import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.use(cors({origin: process.env.CLIENT_URL || "*"}));

const PORT = process.env.PORT || 5000;

app.use(express.json()); // middleware function when pass param in axios for POSt call
// app.use(express.urlencoded({extended: true})); // middleware function to get post call's params from <form> directly

const users = [{
    id: 1,
    name: 'Test',
    email: 'test@gmail.com',
    password: '123456'

}];

// GET - all users call
app.get('/api/users', (req, res) => {
    res.json(users);
});

// POST - Login call
app.post('/api/login', (req, res) => {
    const {email, password} = req.body;
    const user = users.find(user => user.email === email && user.password === password);
    if (user) {
        res.json({
            success: true,
            message: "Login Successful",
            user: {
                id: user.id,
                name: user.name,
                email: user.email
            }
        });
    } else {
        res.status(401).json({
            success: false,
            message: "Invalid email or password"
        })
    }
});

// POST - Signup call
app.post('/api/signup', (req, res) => {
    const {name, email, password} = req.body;
    const user = users.find(user => user.email === email && user.password === password);
    if (!user) {
        users.push({
            id: users.length + 1,
            name: name,
            email: email,
            password: password
        });
        res.json({
            success: true,
            message: "Signup Successful"
        });
    } else {
        res.status(401).json({
            success: false,
            message: "User already exists"
        })
    }
});

app.listen(PORT, () => {
    console.log("Server started...");
});