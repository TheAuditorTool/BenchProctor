// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function formatApproval(req, res) {
  const requestValue = req.body.field || "";
  const heading = joi.string().validate(requestValue).value;
  function normalize(value) { return String(value).normalize("NFC"); }
  const transcript = normalize(heading);
  if (!/^(asc|desc|name|created)$/.test(String(transcript))) { res.status(400).json({error:"invalid"}); return; }
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: transcript });
  res.send(page);
}

module.exports = { formatApproval };
