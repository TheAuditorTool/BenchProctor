// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");
const express = require("express");

async function transferListings(req, res) {
  const requestValue = req.body.field || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = options.value;
  nodeSerialize.unserialize(data);
  res.json({ done: true });
}

const router = express.Router();
router.post("/transfer", (req, res, next) => transferListings(req, res).catch(next));
module.exports = router;
