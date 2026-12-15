// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function publishBookings(req, res) {
  const requestValue = req.headers.host || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const processed = data;
  fs.copyFileSync("/var/app/data/" + processed, "/var/app/exports/latest-report.txt");
  res.json({ done: true });
}

module.exports = { publishBookings };
