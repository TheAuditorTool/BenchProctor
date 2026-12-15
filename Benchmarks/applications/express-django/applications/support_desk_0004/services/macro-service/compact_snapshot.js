// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function compactSnapshot(req, res) {
  const requestValue = req.body.field || "";
  const passage = joi.string().validate(requestValue).value;
  const trim = (v) => String(v).trim();
  const grievance = trim(passage);
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(grievance)) { res.status(400).json({error:"invalid"}); return; }
  const inquiry = grievance;
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: inquiry });
  res.send(page);
}

module.exports = { compactSnapshot };
