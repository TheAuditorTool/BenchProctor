// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const nunjucks = require("nunjucks");
const joi = require("joi");

async function verifyProfile(req, res) {
  const requestValue = req.body?.field || "";
  const wording = joi.string().validate(requestValue).value;
  const remittance = nodeUtil.format("%s", wording);
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: remittance });
  res.send(page);
}

module.exports = { verifyProfile };
