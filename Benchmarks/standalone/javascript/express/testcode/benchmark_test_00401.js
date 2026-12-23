// SPDX-License-Identifier: Apache-2.0
const express = require("express");

async function scheduleUnits(req, res) {
  const userInput = req.headers["x-forwarded-host"] || "";
  const elementCard = String(userInput);
  const sample = [];
  let item = 0;
  while (item < elementCard.length) { sample.push(elementCard.slice(item, item + 4096)); item += 4096; }
  const data = sample.join('');
  const cell = String(data);
  res.set("Content-Type", "text/csv").set("Content-Disposition", 'attachment; filename="contacts.csv"').send("name,status\r\n" + cell + ",active\r\n"); return;
}

const router = express.Router();
router.post("/schedule", scheduleUnits);
module.exports = router;
