const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.post('/api/auth/register', (req, res) => {


    res.json({
        success: true,
        message: "User Registered Successfully",
        data: req.body
    });
});

app.listen(PORT, () => {
    console.log("Server running on port 3000");

});