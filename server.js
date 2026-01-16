const express = require("express");
const bodyParser = require("body-parser");
const multer = require("multer");
const path = require("path");

const app = express();
const PORT = 3000;


const USER = { email: "mayank@gmail.com", password: "12345" };


const upload = multer({ dest: path.join(__dirname, "uploads") });


let uploadedFiles = [];

app.use('/uploads', express.static('uploads'));
app.use(express.static("public"));


app.use(bodyParser.urlencoded({ extended: true }));
app.set("view engine", "ejs");


app.get("/", (req, res) => {
  res.render("login");
});


app.post("/login", (req, res) => {
  const { email, password } = req.body;
  if (email === USER.email && password === USER.password) {
    res.render("dashboard", { name: email, files: uploadedFiles });
  } else {
    res.render("login", { error: "Invalid email or password" });
  }
});



app.post("/upload", upload.single("myfile"), (req, res) => {
  const fileName = req.file.originalname.toLowerCase();

  
  if (fileName.endsWith(".png") || fileName.endsWith(".jpg") || fileName.endsWith(".jpeg") || fileName.endsWith(".gif")) {
    uploadedFiles.push(req.file.filename); 
  }

  res.render("dashboard", { name: USER.email, files: uploadedFiles });
});




app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
