// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");
const express = require("express");

async function showVenues(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].originalname) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).split(",").map((snapshotLeaf) => snapshotLeaf.trim()).join(",");
  const cell = String(data);
  const row = [cell, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
  res.json({ done: true });
}

const router = express.Router();
router.post("/show", (req, res, next) => showVenues(req, res).catch(next));
module.exports = router;
