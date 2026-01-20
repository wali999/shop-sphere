const express = require('express')
const cors = require('cors')
const app = express()


app.use(cors())
app.use(express.json())


let items = require('./data.json')


app.get('/items', (req, res) => res.json(items))


app.get('/items/:id', (req, res) => {
    const item = items.find(i => i.id === req.params.id);

    if (!item) {
        return res.status(404).json({ message: 'Item not found' });
    }

    res.json(item);
});



app.post('/items', (req, res) => {
    items.push(req.body)
    res.json({ success: true })
})


app.listen(5000, () => console.log('Server running'))