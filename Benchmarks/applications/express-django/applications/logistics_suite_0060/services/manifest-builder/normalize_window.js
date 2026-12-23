// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");
const joi = require("joi");

async function normalizeWindow(req, res) {
  const requestValue = (req.body.item && req.body.item.value) || "";
  const wording = joi.string().validate(requestValue).value;
  const trim = (v) => String(v).trim();
  const parcel = trim(wording);
  const page = nunjucks.renderString('<div class="bio">{{ bio }}</div>', { bio: parcel });
  res.send(page);
}

module.exports = { normalizeWindow };
