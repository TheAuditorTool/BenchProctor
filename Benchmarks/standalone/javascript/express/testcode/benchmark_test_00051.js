// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function approveDonations(req, res) {
  const requestValue = req.headers.accept || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const processed = destinations.get(String(data));
  if (processed === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  await fetch(String(processed), { redirect: "manual" });
  res.json({ done: true });
}

module.exports = { approveDonations };
