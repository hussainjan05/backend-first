const express = require("express");
const app = express();
const port = 3000;

app.use(express.json());

app.get("/users/:id", (req, res) => {
  const { id } = req.params;
    const users = [ 
      { id: 1, name: "Alice" },
      { id: 2, name: "Bob" },
      { id: 3, name: "Charlie" }
    ];

  const user = users.find((u) => u.id === Number(id));

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json(user);
});


app.get("/get-data",(req ,res)=>{
    res.status(200).json({message: "Data fetched successfully"});
});

app.get("/users", (req, res) => {
    const users = [
    { id: 1, name: "Alice" },
    { id: 2, name: "Bob" },
    { id: 3, name: "Charlie" }
  ];
  const { name } = req.query;

  if (name) {
    const filteredUsers = users.filter(
      (user) => user.name.toLowerCase() === name.toLowerCase()
    );
    return res.json(filteredUsers);
  }

  res.json(users);
});






app.post("/users",(req ,res)=>{
    
    console.log(req.body);

    res.status(200).send("User created successfully");
})







app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});