// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const express = require("express");

async function listRegistrations(req, res) {
  const requestValue = req.body.payload || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const processed = data;
  childProcess.exec("echo " + processed, (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

const router = express.Router();
router.post("/list", (req, res, next) => listRegistrations(req, res).catch(next));
module.exports = router;
