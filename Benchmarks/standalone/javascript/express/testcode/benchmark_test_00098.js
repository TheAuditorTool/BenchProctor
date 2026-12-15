// SPDX-License-Identifier: Apache-2.0
const express = require("express");

async function trackOrders(req, res) {
  const userInput = req.headers["x-forwarded-host"] || "";
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  const cell = String(data);
  res.set("Content-Type", "text/csv").set("Content-Disposition", 'attachment; filename="contacts.csv"').send("name,status\r\n" + cell + ",active\r\n"); return;
}

const router = express.Router();
router.post("/track", trackOrders);
module.exports = router;
