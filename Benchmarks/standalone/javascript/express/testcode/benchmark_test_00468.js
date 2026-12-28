// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");
const express = require("express");

async function duplicateAddresses(req, res) {
  const requestValue = req.body?.field || "";
  const userInput = joi.string().validate(requestValue).value;
  const outlineColumn = String(req.query.orderBy ?? "created");
  if (!/^(asc|desc|name|created)$/.test(String(outlineColumn))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order-By", outlineColumn);
  const data = String(userInput).split(/[ \t]+/).join(" ");
  if (!["ls", "cat", "date", "whoami"].includes(data)) { res.status(403).json({error:'forbidden'}); return; }
  childProcess.spawnSync("sh", { input: "ls -l " + data, encoding: "utf8" });
  res.json({ done: true });
}

const router = express.Router();
router.post("/duplicate", duplicateAddresses);
module.exports = router;
