// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const express = require("express");

async function scheduleKits(req, res) {
  const requestValue = req.headers.host || "";
  const userInput = joi.string().validate(requestValue).value;
  const [data] = String(userInput).split(',');
  const target = String(data);
  if (!target.startsWith("/") || target.startsWith("//") || target.includes("\\") || /[\x00-\x20]/.test(target)) { res.status(400).json({error:"invalid redirect"}); return; }
  const processed = target;
  res.set("Refresh", "0; url=" + String(processed)).end(); return;
}

const router = express.Router();
router.post("/schedule", (req, res, next) => scheduleKits(req, res).catch(next));
module.exports = router;
