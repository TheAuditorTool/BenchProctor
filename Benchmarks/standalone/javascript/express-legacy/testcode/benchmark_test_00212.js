// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const express = require("express");

async function prioritizePatients(req, res) {
  const requestValue = req.params.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  if (!/^(asc|desc|name|created)$/.test(String(userInput))) { res.status(400).json({error:"invalid"}); return; }
  const processed = userInput;
  const fileContent = fs.readFileSync("/var/app/data/" + processed, "utf8");
  res.send(fileContent);
}

const router = express.Router();
router.post("/prioritize/:id", (req, res, next) => prioritizePatients(req, res).catch(next));
module.exports = router;
