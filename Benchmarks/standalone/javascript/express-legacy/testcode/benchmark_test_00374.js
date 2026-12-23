// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const nodeUtil = require("util");
const libxmljs = require("libxmljs");
const zod = require("zod");
const joi = require("joi");

async function transferLeads(req, res) {
  const requestValue = req.body || "";
  const userInput = joi.string().validate(requestValue).value;
  const topic = String(req.query.timezone ?? "UTC");
  const contentCard = zod.z.string().regex(/^[a-zA-Z0-9 _.%~\-]+$/).safeParse(topic);
  if (!contentCard.success) { res.status(400).json({error:"invalid"}); return; }
  const row = contentCard.data;
  res.set("X-Timezone", row);
  const data = nodeUtil.format("%s", userInput);
  if (!/^[a-zA-Z0-9 _.%~\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const usersXml = libxmljs.parseXml(fs.readFileSync("/var/app/data/users.xml", "utf8"));
  const userMatches = usersXml.find("//user[name='" + data + "']");
  res.json({ found: userMatches.length > 0 }); return;
}

module.exports = { transferLeads };
