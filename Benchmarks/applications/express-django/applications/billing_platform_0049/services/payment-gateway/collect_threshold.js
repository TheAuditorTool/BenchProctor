// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const joi = require("joi");

async function collectThreshold(req, res) {
  const requestValue = req.body?.field || "";
  const citation = joi.string().validate(requestValue).value;
  const dunning = nodeUtil.format("%s", citation);
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(dunning)) { res.status(400).json({error:"invalid"}); return; }
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: dunning });
  res.send(page);
}

module.exports = { collectThreshold };
