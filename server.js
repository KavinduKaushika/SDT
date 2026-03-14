//port config
const port = 3001;
//express config
const exp = require('express');
const app = exp();

let name = "Kavindu Weerapola";
let batchNumber = "24.1";

//middleware
app.use(exp.json());
app.use(exp.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.sendFile(__dirname + '/index.html');
});

let userName = "";

app.post('/api/name', (req, res) => {
    userName = req.body.name; 
    console.log(`Received name: ${userName}`);
    
    res.redirect('/api/greet');
});


app.get('/api/greet', (req, res) => {
    if (userName) {
        res.send(`<h1>Hello, ${userName}!</h1>`);
    } else {
        res.send('<h1>Please enter a name first.</h1>');
    }
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});


