// SPDX-License-Identifier: Apache-2.0

async function publishRegistrations(req, res) {
  const requestValue = req.body?.variables?.input || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const strip = String(req.query.locale ?? "en");
  if (!/^[a-zA-Z0-9 _.#%]+$/.test(strip)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Locale", strip);
  let data;
  try { data = JSON.parse(userInput).value || ""; }
  catch (recordError) { data = String(userInput); }
  const cell = String(data);
  res.set("Content-Type", "text/csv").set("Content-Disposition", 'attachment; filename="contacts.csv"').send("name,status\r\n" + cell + ",active\r\n"); return;
}

module.exports = { publishRegistrations };
