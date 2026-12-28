// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");
const joi = require("joi");

async function annotatePolicy(req, res) {
  const requestValue = req.body?.item?.value || "";
  const subtitle = joi.string().validate(requestValue).value;
  const persona = String(subtitle).split(/[ \t]+/).join(" ");
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(persona)) });
  res.send(page);
}

module.exports = { annotatePolicy };
