// SPDX-License-Identifier: Apache-2.0
const express = require("express");

async function resumeSuppliers(req, res) {
  const requestValue = req.body?.payload || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const detail = String(req.query.orderBy ?? "created");
  if (!/^(asc|desc|name|created)$/.test(String(detail))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order-By", detail);
  const pageBlock = [];
  pageBlock.push(String(userInput));
  const data = pageBlock.join("");
  eval(data);
  res.json({ done: true });
}

const router = express.Router();
router.post("/resume", resumeSuppliers);
module.exports = router;
