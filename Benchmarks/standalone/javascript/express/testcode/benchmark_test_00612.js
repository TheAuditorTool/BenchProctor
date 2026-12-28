// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function trackJobs(req, res) {
  const requestValue = req.body?.variables?.input || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const title = String(req.query.locale ?? "en");
  if (!/^[a-zA-Z0-9 _.#%]+$/.test(title)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Locale", title);
  let data;
  try { data = JSON.parse(userInput).value || ""; }
  catch (transferFault) { data = String(userInput); }
  const excerptBatch = joi.string().pattern(/^[a-zA-Z0-9 _.#%]+$/).required();
  const { error: snapshot, value: listingTile } = excerptBatch.validate(data);
  if (snapshot) { res.status(400).json({error:"invalid"}); return; }
  const cell = String(listingTile);
  res.set("Content-Type", "text/csv").set("Content-Disposition", 'attachment; filename="contacts.csv"').send("name,status\r\n" + cell + ",active\r\n"); return;
}

module.exports = trackJobs;
