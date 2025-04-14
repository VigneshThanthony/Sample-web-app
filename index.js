const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('Hello World! This is a Dockerized app');
});

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Welcome to Vignesh's Student Web App</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            background-color: #f0f4f8;
            text-align: center;
            padding: 100px;
        }
        h1 {
            color: #2c3e50;
        }
        p {
            color: #34495e;
        }
        .container {
            background: white;
            padding: 50px;
            border-radius: 10px;
            box-shadow: 0px 0px 15px rgba(0,0,0,0.1);
            display: inline-block;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>Welcome to Vignesh's Apache Web App</h1>
        <p>This is a sample student login web application deployed using Jenkins, Docker, and EC2.</p>
        <p>Powered by Apache Server 🚀</p>
    </div>
</body>
</html>
