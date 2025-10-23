const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());

app.use(express.urlencoded({extended: false}));
app.use(express.json());
app.use(express.text());

app.post('/reportData', (req, res) => {
    console.log(req.body);
    res.status(200).send('ok');
});

app.listen(8888, () => {
    console.log('server is running on 8888 port');
})