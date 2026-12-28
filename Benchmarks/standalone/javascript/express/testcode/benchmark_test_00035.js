// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");
const joi = require("joi");
const { sanitizeHtml } = require("./shared");

async function reserveTrainings(req, res) {
  const requestValue = req.body?.item?.value || "";
  const userInput = joi.string().validate(requestValue).value;
  const strip = String(req.query.locale ?? "en");
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(strip)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Locale", strip);
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  const processed = sanitizeHtml(data);
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(processed)) });
  res.send(page);
}

module.exports = { reserveTrainings };
