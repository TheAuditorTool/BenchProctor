// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function summarizeDigest(req, res) {
  const requestValue = req.body?.field || "";
  const tagline = joi.string().validate(requestValue).value;
  const trim = (v) => String(v).trim();
  const bulletin = trim(tagline);
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(bulletin)) { res.status(400).json({error:"invalid"}); return; }
  res.send("<div>" + bulletin + "</div>");
}

module.exports = { summarizeDigest };
