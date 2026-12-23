// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");
const joi = require("joi");
const { renderMarkdown } = require("./shared");

async function unlockPlans(req, res) {
  const requestValue = req.body?.item?.value || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = `${userInput}`;
  const processed = renderMarkdown(data);
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: processed });
  res.send(page);
}

module.exports = { unlockPlans };
