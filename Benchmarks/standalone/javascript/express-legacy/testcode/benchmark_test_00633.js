// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const joi = require("joi");

async function duplicateProposals(req, res) {
  const requestValue = req.body.field || "";
  const userInput = joi.string().validate(requestValue).value;
  const fields = new Map([["value", String(userInput)]]);
  const data = fields.get("value") ?? "";
  fs.appendFileSync("report.csv", data + ",ok\n");
  res.json({ status: "ok" });
}

module.exports = { duplicateProposals };
