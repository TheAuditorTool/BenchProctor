// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

async function holdCoupons(req, res) {
  const requestValue = req.body?.payload || "";
  const userInput = joi.string().validate(requestValue).value;
  const snapshot = String(req.query.range ?? "own");
  if (snapshot === "all") {
    if (!(req.session && req.session.role === "admin")) { res.status(403).json({error:"forbidden"}); return; }
  }
  res.set("X-Range", snapshot === "all" ? "all" : "own");
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (recordProblem) { data = userInput; }
  const recordId = Number.parseInt(String(data), 10);
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  res.json({ size: attachment.length }); return;
}

module.exports = { holdCoupons };
