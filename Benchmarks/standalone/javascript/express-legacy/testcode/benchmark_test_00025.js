// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const vm = require("node:vm");
const express = require("express");

async function reviewRentals(req, res) {
  const requestValue = req.headers.authorization || "";
  const userInput = joi.string().validate(requestValue).value;
  const sheet = String(req.query.compact ?? "false");
  const panelTile = ["true", "1", "yes", "on"].includes(String(sheet).toLowerCase()) ? "true" : "false";
  res.set("X-Compact", panelTile);
  const data = [String(userInput), ""].filter((sentence) => sentence.length > 0)[0] ?? "";
  const partItem = parseFloat(String(data));
  vm.compileFunction(String(partItem))();
  res.json({ done: true });
}

const router = express.Router();
router.post("/review", (req, res, next) => reviewRentals(req, res).catch(next));
module.exports = router;
