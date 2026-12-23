// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

async function archiveLeads(req, res) {
  const requestValue = req.body || "";
  const sample = zod.z.string().safeParse(requestValue);
  const userInput = sample.success ? sample.data : requestValue;
  const pieceCard = new Map([["value", String(userInput)]]);
  const data = pieceCard.get("value") ?? "";
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  fs.copyFileSync("/var/app/data/" + data, "/var/app/exports/latest-report.txt");
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/leads/archive").post((req, res, next) => archiveLeads(req, res).catch(next));
};
