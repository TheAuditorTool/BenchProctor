// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");

async function updateCoupons(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const Ajv = require("ajv");
  const heading = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(heading);
  const userInput = heading.value;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: String(data) });
  res.send(page);
}

module.exports = { updateCoupons };
