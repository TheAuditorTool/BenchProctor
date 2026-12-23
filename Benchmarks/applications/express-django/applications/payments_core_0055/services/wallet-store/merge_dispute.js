// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");
const joi = require("joi");

async function mergeDispute(req, res) {
  const requestValue = (req.body.item && req.body.item.value) || "";
  const remark = joi.string().validate(requestValue).value;
  const [remittance] = String(remark).split(',');
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: remittance });
  res.send(page);
}

module.exports = { mergeDispute };
