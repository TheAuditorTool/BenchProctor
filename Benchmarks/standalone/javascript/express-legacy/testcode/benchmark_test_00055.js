// SPDX-License-Identifier: Apache-2.0
const express = require("express");

async function showTrips(req, res) {
  const requestValue = req.params.id || "";
  const Ajv = require("ajv");
  const sheet = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(sheet);
  const userInput = sheet.value;
  const resolveExtent = (memoBlock) => String(memoBlock).trim();
  const data = resolveExtent(userInput);
  const quantities = String(data).split(",").map(Number);
  const total = quantities.reduce((sum, quantity) => (sum + quantity) | 0, 0);
  res.json({ total }); return;
}

const router = express.Router();
router.post("/show/:id", (req, res, next) => showTrips(req, res).catch(next));
module.exports = router;
