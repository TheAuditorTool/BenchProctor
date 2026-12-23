// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");
const joi = require("joi");

async function buildBundle(req, res) {
  const requestValue = req.body.field || "";
  const caption = joi.string().validate(requestValue).value;
  const synopsis = decodeURIComponent(caption);
  const page = nunjucks.renderString('<div class="bio">{{ bio }}</div>', { bio: synopsis });
  res.send(page);
}

module.exports = { buildBundle };
