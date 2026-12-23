// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");
const express = require("express");

async function holdReturns(req, res) {
  const requestValue = req.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const phrase = [];
  phrase.push(String(userInput));
  const data = phrase.join("");
  const { Script } = vm;
  new Script(String(data)).runInNewContext({ Math });
  res.json({ done: true });
}

const router = express.Router();
router.post("/hold", (req, res, next) => holdReturns(req, res).catch(next));
module.exports = router;
