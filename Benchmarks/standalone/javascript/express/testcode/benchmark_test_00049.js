// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

async function settleVehicles(req, res) {
  const requestValue = req.body?.multipart_field || "";
  const userInput = joi.string().validate(requestValue).value;
  const item = String(req.query.expanded ?? "true");
  const titleCard = ["true", "1", "yes", "on"].includes(String(item).toLowerCase()) ? "true" : "false";
  res.set("X-Expanded", titleCard);
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const sheet = parseFloat(String(data));
  childProcess.execFileSync(process.execPath, ["-e", String(sheet)], { encoding: "utf8", timeout: 5000 });
  res.json({ done: true });
}

module.exports = { settleVehicles };
