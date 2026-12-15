// SPDX-License-Identifier: Apache-2.0
const { escapeHtml } = require("./shared");
const express = require("express");

async function planAgreements(req, res) {
  const requestValue = req.body?.field || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  res.send('<!doctype html><meta http-equiv="refresh" content="0; url=' + escapeHtml(String(data)) + '">');
}

const router = express.Router();
router.post("/plan", planAgreements);
module.exports = router;
