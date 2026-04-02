const express = require('express');
const fs = require('fs'); 
const path = require("path");
const users = require('./MOCK_DATA.json');



const app = express();
const port = 3000;

app.use(express.urlencoded({ extended: false }));
app.use(express.json());

app.get('/users', (req, res) => { 
  res.json(users); });
  
  app.get('/users/:id', (req, res) => { 
    const id = Number(req.params.id);
     const user = users.find(user => user.id === id); 
     return res.json(user); });

app.post('/users', (req, res) => {
  const body = req.body;

  const newUser = {
    id: users.length + 1,
    ...body
  };

  users.push(newUser);

  fs.writeFile("./MOCK_DATA.json", JSON.stringify(users, null, 2), (err) => {
    if (err) {
      return res.json({ status: "error" });
    }

    console.log("User added:", newUser); 

    return res.json({
      status: "Nithin",
      id: newUser.id
    });
  });
});
app.patch('/users/:id', (req, res) => {
  const id = Number(req.params.id);
  const body = req.body;

  const userIndex = users.findIndex(u => u.id === id);

  if (userIndex === -1) {
    return res.status(404).json({ message: "User not found" });
  }

  // update user + add status
  users[userIndex] = {
    ...users[userIndex],
    ...body,
    status: "Nani"
  };

  fs.writeFile("./MOCK_DATA.json", JSON.stringify(users, null, 2), (err) => {
    if (err) {
      return res.status(500).json({ status: "error" });
    }

    return res.json({
      status: "success",
      user: users[userIndex]
    });
  });
});
  

app.delete('/users/:id', (req, res) => {
  const id = req.params.id; // keep as string
  console.log("DELETE HIT, ID:", id);

  // read users fresh from file
  let users;
  try {
    users = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
  } catch (err) {
    console.log("Error reading file:", err);
    return res.status(500).json({ message: "File read error" });
  }

  // find the user index (works for string or number IDs)
  const userIndex = users.findIndex(u => u.id == id);
  if (userIndex === -1) {
    console.log("User not found");
    return res.status(404).json({ message: "User not found" });
  }

  // remove the user
  const deletedUser = users.splice(userIndex, 1)[0];

  // write updated array back to file
  try {
    fs.writeFileSync(filePath, JSON.stringify(users, null, 2));
  } catch (err) {
    console.log("Error writing file:", err);
    return res.status(500).json({ message: "File write error" });
  }

  console.log("Deleted:", deletedUser);
  res.json({ status: "success", user: deletedUser });
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});