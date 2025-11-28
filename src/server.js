const express = require('express');
const app = express();

app.use(express.json());

const hotel=[];
let currentId = 1

app.post('/hotels',(req, res) => {
   const {productName,description,stock}=req.body
  const newHotel={id:currentId++,productName,description,stock};
  hotel.push(newHotel);
    res.status(201).json(newHotel);
})

app.get('/hotels', (req, res) => {
  res.json(hotel);
});
app.put('/hotels/:id', (req, res) => {
    const hotelId = parseInt(req.params.id);
    const { productName, description, stock } = req.body;

    const hotelIndex = hotel.findIndex(h => h.id === hotelId);

    if (hotelIndex === -1) {
        return res.status(404).json({ message: 'Hotel not found' });
    }

    hotel[hotelIndex] = { id: hotelId, productName, description, stock };

    res.json(hotel[hotelIndex]);
});
app.patch('/hotels/:id', (req, res) => {
    const hotelId = parseInt(req.params.id);
    const updateData = req.body;

    const hotelIndex = hotel.findIndex(h => h.id === hotelId);

    if (hotelIndex === -1) {
        return res.status(404).json({ message: 'Hotel not found' });
    }

    hotel[hotelIndex] = {
        ...hotel[hotelIndex],
        ...updateData
    };

    res.json(hotel[hotelIndex]);
});

app.delete('/hotels/:id', (req, res) => {
    const hotelId = parseInt(req.params.id);
    const hotelIndex = hotel.findIndex(h => h.id === hotelId);
    if (hotelIndex === -1) {
        return res.status(404).json({ message: 'Hotel not found' });
    }
    hotel.splice(hotelIndex, 1);
    res.status(204).send();
});

const port = 3000;  

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
