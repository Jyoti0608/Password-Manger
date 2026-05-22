const express = require('express')
const { MongoClient } = require('mongodb');
const dotenv = require('dotenv')
const bodyparser = require('body-parser')
const { ObjectId } = require('mongodb');
const cors=require('cors')

dotenv.config()

const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);

const dbName = 'passop';

const app = express()

const port = process.env.PORT || 3000
app.use(bodyparser.json())
app.use(cors())

client.connect();

// GET all passwords
app.get('/', async (req, res) => {
  const db = client.db(dbName);
  const collection = db.collection('Passwords');

  const finalResult = await collection.find({}).toArray();
  res.json(finalResult)
})

// SAVE password
app.post('/', async (req, res) => {
    const password=req.body
  const db = client.db(dbName);
  const collection = db.collection('Passwords');

 const finalResult = await collection.insertOne(password);
  res.send("Data saved successfully");
})

//delete password by id
app.delete('/', async (req, res) => {
  const db = client.db(dbName);
  const collection = db.collection('Passwords');

  const id = req.body.id;

  const result = await collection.deleteOne({
    _id: new ObjectId(id)
  });

  res.send(result);
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})