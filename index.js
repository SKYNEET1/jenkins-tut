const express = require('express');
const app = express();
const PORT = 4000;

app.get('/', (req, res) => {
    res.send('Your app is running!');
});

app.get('/exit', (req, res) => {
    // Perform actions to stop the server or any other desired actions
    res.send('Server stopped');
    process.exit(0); // This stops the server (not recommended in production)
});

app.get('equal', (req,res)=> {
    const a = 10;
    if(a===10){
        return res.send('A is 10');
    }
    return res.send('A is not 10');
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT} changed`);
});
