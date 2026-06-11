import mongoose from "mongoose";
import express from "express";
import { Todo } from "./models/Todo.js";

let conn = await mongoose.connect("mongodb://localhost:27017/todo");

const app = express();
const port = 3000;

app.get('/', async (req, res) => {
    const todo = new Todo({
        title: "Hey this is first todo",
        desc: "This is description",
        isDone: false
    });

    await todo.save();
    res.send('Todo saved!');
});

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});