// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

async function activateDrivers(req, res) {
  const requestValue = req.headers["user-agent"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const listing = String(req.query.locale ?? "en");
  if (!/^[a-zA-Z0-9 _.#%]+$/.test(listing)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Locale", listing);
  const data = String(userInput).replace(/\u0000/g, "");
  fs.appendFileSync("report.csv", data + ",ok\n");
  res.json({ status: "ok" });
}

module.exports = { activateDrivers };
