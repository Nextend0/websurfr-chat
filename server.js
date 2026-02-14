const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let messages = [];

app.get("/messages", (req, res) => {
  res.json(messages);
});

app.post("/messages", (req, res) => {
  const name = req.body.name;
  const text = req.body.text;

  if (!name || !text) {
    return res.sendStatus(400);
  }

  const newMessage = {
    name: name,
    text: text,
    time: new Date().toLocaleString()
  };

  messages.unshift(newMessage);

  if (messages.length > 20) {
    messages.pop();
  }

  res.sendStatus(200);
});

app.listen(process.env.PORT || 3000);
