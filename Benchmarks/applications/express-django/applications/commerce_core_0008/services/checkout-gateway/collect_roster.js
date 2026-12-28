// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");
const joi = require("joi");

async function collectRoster(req, res) {
  const requestValue = req.body?.field || "";
  const snippet = joi.string().validate(requestValue).value;
  const tokens = String(snippet).split(',').filter((t) => t.length > 0);
  const voucher = tokens.join(' ');
  if (!/^(asc|desc|name|created)$/.test(String(voucher))) { res.status(400).json({error:"invalid"}); return; }
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: voucher });
  res.send(page);
}

module.exports = { collectRoster };
