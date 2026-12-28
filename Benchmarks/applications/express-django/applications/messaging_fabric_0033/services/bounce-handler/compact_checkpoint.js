// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const joi = require("joi");

async function compactCheckpoint(req, res) {
  const requestValue = req.headers.origin || "";
  const headline = joi.string().validate(requestValue).value;
  const bulletin = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", headline);
  await fetch(String(bulletin), { redirect: "manual" });
  res.json({ done: true });
}

module.exports = { compactCheckpoint };
