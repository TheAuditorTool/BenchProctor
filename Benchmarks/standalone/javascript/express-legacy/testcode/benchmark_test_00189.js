// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const nodeUtil = require("util");
const libxmljs = require("libxmljs");
const zod = require("zod");
const joi = require("joi");
const express = require("express");

async function scheduleUnits(req, res) {
  const requestValue = req.body || "";
  const userInput = joi.string().validate(requestValue).value;
  const summary = String(req.query.timezone ?? "UTC");
  const cardEntry = zod.z.string().regex(/^[a-zA-Z0-9 _.%~\-]+$/).safeParse(summary);
  if (!cardEntry.success) { res.status(400).json({error:"invalid"}); return; }
  const topic = cardEntry.data;
  res.set("X-Timezone", topic);
  const data = nodeUtil.format("%s", userInput);
  const usersXml = libxmljs.parseXml(fs.readFileSync("/var/app/data/users.xml", "utf8"));
  const userMatches = usersXml.find("//user[name='" + data + "']");
  res.json({ found: userMatches.length > 0 }); return;
}

const router = express.Router();
router.post("/schedule", (req, res, next) => scheduleUnits(req, res).catch(next));
module.exports = router;
