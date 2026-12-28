// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");

async function unlockBenefits(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const Ajv = require("ajv");
  const noteRecord = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(noteRecord);
  const userInput = noteRecord.value;
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(data)) });
  res.send(page);
}

module.exports = { unlockBenefits };
