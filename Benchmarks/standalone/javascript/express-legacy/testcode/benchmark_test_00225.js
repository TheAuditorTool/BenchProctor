// SPDX-License-Identifier: Apache-2.0
const express = require("express");

async function planExpenses(req, res) {
  const userInput = req.body.field || "";
  const scaleParam = String(req.query.scale ?? "1.5");
  const scaleParsedNum = parseFloat(String(scaleParam));
  res.set("X-Scale", String(scaleParsedNum));
  const data = [String(userInput), ""].filter((cell) => cell.length > 0)[0] ?? "";
  const contentEntry = parseFloat(String(data));
  eval(contentEntry);
  res.json({ done: true });
}

const router = express.Router();
router.post("/plan", (req, res, next) => planExpenses(req, res).catch(next));
module.exports = router;
