// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");
const express = require("express");

async function mergeBids(req, res) {
  const requestValue = req.headers.referer || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  vm.compileFunction(String(data))();
  res.json({ done: true });
}

const router = express.Router();
router.post("/merge", (req, res, next) => mergeBids(req, res).catch(next));
module.exports = router;
