// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");
const express = require("express");

async function estimatePayments(req, res) {
  const requestValue = req.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  const processed = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  vm.compileFunction(String(processed))();
  res.json({ done: true });
}

const router = express.Router();
router.post("/estimate", (req, res, next) => estimatePayments(req, res).catch(next));
module.exports = router;
