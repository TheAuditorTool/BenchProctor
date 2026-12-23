// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");
const express = require("express");

async function submitRentals(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const section = String(req.query.orderBy ?? "created");
  if (!/^(asc|desc|name|created)$/.test(String(section))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order-By", section);
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(userInput).split("\n").forEach(collect);
  const data = lines.join("\n");
  childProcess.execSync("echo " + data);
  res.json({ done: true });
}

const router = express.Router();
router.post("/submit", (req, res, next) => submitRentals(req, res).catch(next));
module.exports = router;
