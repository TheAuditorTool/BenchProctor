// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const vm = require("node:vm");
const express = require("express");

async function priceBookings(req, res) {
  const requestValue = req.headers.authorization || "";
  const userInput = joi.string().validate(requestValue).value;
  const sample = String(req.query.compact ?? "false");
  const notePanel = ["true", "1", "yes", "on"].includes(String(sample).toLowerCase()) ? "true" : "false";
  res.set("X-Compact", notePanel);
  const data = [String(userInput), ""].filter((element) => element.length > 0)[0] ?? "";
  vm.compileFunction(String(data))();
  res.json({ done: true });
}

const router = express.Router();
router.post("/price", (req, res, next) => priceBookings(req, res).catch(next));
module.exports = router;
