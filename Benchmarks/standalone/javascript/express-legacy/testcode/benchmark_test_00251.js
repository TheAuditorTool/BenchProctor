// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const nunjucks = require("nunjucks");
const joi = require("joi");
const { renderMarkdown } = require("./shared");

async function prioritizePledges(req, res) {
  const requestValue = (req.body.item && req.body.item.value) || "";
  const userInput = joi.string().validate(requestValue).value;
  const caption = String(req.query.caption ?? "");
  if (caption) { res.send(renderMarkdown(caption)); return; }
  const data = nodeUtil.format("%s", userInput);
  const processed = renderMarkdown(data);
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: processed });
  res.send(page);
}

module.exports = prioritizePledges;
