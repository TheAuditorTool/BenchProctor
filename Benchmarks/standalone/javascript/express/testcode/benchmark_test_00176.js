// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");
const joi = require("joi");

async function extendTransfers(req, res) {
  const requestValue = req.body?.item?.value || "";
  const userInput = joi.string().validate(requestValue).value;
  const block = String(req.query.locale ?? "en");
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(block)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Locale", block);
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(data)) });
  res.send(page);
}

module.exports = { extendTransfers };
