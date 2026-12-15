// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");

async function publishSeasons(req, res) {
  const requestValue = req.query.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: data });
  res.send(page);
}

module.exports = { publishSeasons };
