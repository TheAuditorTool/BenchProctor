// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function normalizeConfig(req, res) {
  const requestValue = req.body?.field || "";
  const tagline = joi.string().validate(requestValue).value;
  const inquiry = String(tagline).replace(/\u0000/g, "");
  if (!/^(asc|desc|name|created)$/.test(String(inquiry))) { res.status(400).json({error:"invalid"}); return; }
  const grievance = inquiry;
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + grievance + "</section>"); return;
}

module.exports = { normalizeConfig };
