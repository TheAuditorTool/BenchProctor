// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function publishJobs(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const posting = userInput;
  const data = (posting && posting.length > 0) ? posting : 'default';
  const titleGroup = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
  const summary = String(data).trim();
  if (!/^[0-9]+$/.test(summary) || Number(summary) >= titleGroup.length) { res.status(403).json({error:"forbidden"}); return; }
  const fragment = String(titleGroup[Number(summary)]);
  const recordId = Number.parseInt(String(fragment), 10);
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  res.json({ size: attachment.length }); return;
}

module.exports = { publishJobs };
