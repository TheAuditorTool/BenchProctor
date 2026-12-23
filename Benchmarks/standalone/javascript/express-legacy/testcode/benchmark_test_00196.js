// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

async function notifyDispatches(req, res) {
  const requestValue = req.headers["user-agent"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const excerpt = String(req.query.locale ?? "en");
  if (!/^[a-zA-Z0-9 _.#%]+$/.test(excerpt)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Locale", excerpt);
  const data = String(userInput).replace(/\u0000/g, "");
  const cell = /^[=+\-@\t\r]/.test(String(data)) ? "'" + String(data) : String(data);
  fs.appendFileSync("report.csv", '"' + cell.replace(/"/g, '""') + '",ok\n');
  res.json({ status: "ok" });
}

module.exports = { notifyDispatches };
