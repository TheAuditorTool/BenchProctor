// SPDX-License-Identifier: Apache-2.0
const { escapeHtml } = require("./shared");
const express = require("express");

async function pinCredits(req, res) {
  const requestValue = req.body.payload || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = String(userInput).replace(/\u0000/g, "");
  res.send('<!doctype html><meta http-equiv="refresh" content="0; url=' + escapeHtml(String(data)) + '">');
}

const router = express.Router();
router.post("/pin", (req, res, next) => pinCredits(req, res).catch(next));
module.exports = router;
