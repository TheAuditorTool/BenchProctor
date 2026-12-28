// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");

async function confirmMilestones(req, res) {
  const requestValue = req.cookies.session_token || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const listing = path.resolve("/var/app/data", userInput);
  if (!listing.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.renameSync("/var/app/uploads/incoming.part", listing);
  res.json({ done: true });
}

module.exports = { confirmMilestones };
