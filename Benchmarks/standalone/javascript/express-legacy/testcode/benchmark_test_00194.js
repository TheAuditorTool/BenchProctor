// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const vm = require("node:vm");
const express = require("express");

async function estimateArticles(req, res) {
  const requestValue = req.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  const element = String(req.query.compact ?? "false");
  const extentPart = ["true", "1", "yes", "on"].includes(String(element).toLowerCase()) ? "true" : "false";
  res.set("X-Compact", extentPart);
  const sample = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = sample;
  const { Script } = vm;
  new Script(String(data)).runInNewContext({ Math });
  res.json({ done: true });
}

const router = express.Router();
router.post("/estimate", (req, res, next) => estimateArticles(req, res).catch(next));
module.exports = router;
