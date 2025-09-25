const express = require("express");
const app = express();
const port = 3000;
const bodyParser = require("body-parser"); 


//Middlewares
app.use(bodyParser.json()); 

const todos = [
    {
        id: 1, 
        desc: "Write code",
        completed: false, 
    }, 
    {
        id: 2, 
        desc: "Write another code", 
        completed: true, 
    }
]

app.get("/", (req, res, next) => {
 res.send("Todo List Home Page"); 
}); 

app.get("/todos", (req, res) => {
    res.json(todos); 
})

app.get("/todos/:id", (req, res) => {
    console.log(req.params.id); 
    let todo = todos. filter((todo) => todo.id == req.params.id); 
    res.json(todo);
}); 

app.post("/todos", (req, res) => {
    let body = req.body; 
    console.log(body);
    todos.push(); 
    res.json(todos); 
});

app.put("/todos/:id", (req, res) => {
    let todo = todos.find((todo) => todo.id == req.params.id);
    if (todo) {
        todo.desc = req.body.desc;
        todo.completed = req.body.completed;
        res.json(todos);
    } else {
        req.send("Todo con este id no existe");
    } 
});

app.delete("/todos/:id", (req, res) => {
    let index = todos.findIndex(todo => todo.id == req.params.id);
    todos.splice(index, 1)
    console.log(index); 
    res.json(todos); 
});

app.listen(port, () => {
    console.log("App is listening in PORT: ", port); 

}); 