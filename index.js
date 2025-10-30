const express = require("express");
const cors = require("cors");
const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json())

app.get("/", (req, res) => {
  res.send("Hello world available");
});

app.post('/users',(req,res)=>{
    console.log("Post method call",req.body)
    const newUser = req.body;
    newUser.id = users.length+1;
    users.push(newUser);
    res.send(newUser);
})

// todo save database
const users = [
  { id: 1, name: "sabana", email: "sabana@gmail.com" },
  { id: 2, name: "jabana", email: "jabana@gmail.com" },
  { id: 3, name: "pabana", email: "pabana@gmail.com" },
];

app.get("/users", (req, res) => {
  res.send(users);
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
