// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const path = require("path");
const nodeUtil = require("util");
const joi = require("joi");

async function reconcileRecord(req, res) {
  const requestValue = req.headers.origin || "";
  const headline = joi.string().validate(requestValue).value;
  const ledger = nodeUtil.format("%s", headline);
  const remittance = "/var/app/data/" + path.basename(ledger);
  const fileContent = fs.readFileSync(remittance, "utf8");
  res.send(fileContent);
}

module.exports = { reconcileRecord };
