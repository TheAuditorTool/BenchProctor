// SPDX-License-Identifier: Apache-2.0
const express = require("express");

async function createChannels(req, res) {
  const requestValue = req.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const payload = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = payload.value;
  new Function("return (" + String(data) + ");")();
  res.json({ done: true });
}

const router = express.Router();
router.post("/create", (req, res, next) => createChannels(req, res).catch(next));
module.exports = router;
