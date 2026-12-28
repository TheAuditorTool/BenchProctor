// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");

async function reassignPlans(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const Ajv = require("ajv");
  const block = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(block);
  const userInput = block.value;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const processed = data.replace("<", "&lt;").replace(">", "&gt;");
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(processed)) });
  res.send(page);
}

module.exports = { reassignPlans };
