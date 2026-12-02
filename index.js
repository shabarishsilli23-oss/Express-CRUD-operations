import express from 'express';
const app = express();
app.use(express.json());

 let items = [];
 let nextId = 1;

 // GET one item
 app.get('/items/:id', (req, res) => {
   const item = items.find(i => i.id === Number(req.params.id));
   res.send(item);
 });

 // POST - create item
 app.post('/items', (req, res) => {
   const newItem = { id: nextId++, ...req.body };
   items.push(newItem);
   res.send(newItem);
 });

 // PUT - update item
 app.put('/items/:id', (req, res) => {
   const item = items.find(i => i.id === Number(req.params.id));
   Object.assign(item, req.body);
   res.send(item);
 });

 // DELETE - remove item
 app.delete('/items/:id', (req, res) => {
   const index = items.findIndex(i => i.id === Number(req.params.id));
   const [deleted] = items.splice(index, 1);
   res.send(deleted);
 });
app.listen(3000, () => console.log('Server running on port 3000'));
