import express from "express";
const app = express();

app.get("/", (req, res) => {
  res.send("murakaza neza");
});

app.get("/contact", (req, res) => {
  res.send("<h1>wadusanga kuri UMUNYAMUGISHA SKILLS</h1><p>mpamamagara +25078999999 </p>");
});

app.get("/about", (req, res) => {
  res.send("<h1>Dushaka kubaka softwares zifite ireme</h1>");
});


app.listen(3000, () => {
  console.log("Server running on port 3000.");
});
