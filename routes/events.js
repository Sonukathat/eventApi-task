const express = require("express");
const { ObjectId } = require("mongodb");
const { getDB } = require("../db");

const router = express.Router();

/* CREATE EVENT */
router.post("/", async (req, res) => {
  const db = getDB();
  const result = await db.collection("events").insertOne({
    type: "event",
    ...req.body,
    created_at: new Date()
  });
  res.json({ event_id: result.insertedId });
});

/* GET EVENT BY ID */
router.get("/", async (req, res) => {
  const db = getDB();
  const { id } = req.query;

  const event = await db
    .collection("events")
    .findOne({ _id: new ObjectId(id) });

  res.json(event);
});

/* GET LATEST EVENTS */
router.get("/latest", async (req, res) => {
  const { page = 1, limit = 5 } = req.query;
  const db = getDB();

  const events = await db
    .collection("events")
    .find()
    .sort({ schedule: -1 })
    .skip((page - 1) * limit)
    .limit(Number(limit))
    .toArray();

  res.json(events);
});

/* UPDATE EVENT */
router.put("/:id", async (req, res) => {
  const db = getDB();
  await db.collection("events").updateOne(
    { _id: new ObjectId(req.params.id) },
    { $set: req.body }
  );
  res.json({ message: "Event updated" });
});

/* DELETE EVENT */
router.delete("/:id", async (req, res) => {
  const db = getDB();
  await db.collection("events").deleteOne({
    _id: new ObjectId(req.params.id)
  });
  res.json({ message: "Event deleted" });
});

module.exports = router;
