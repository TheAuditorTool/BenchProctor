// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");
const joi = require("joi");

async function reconcileCheckpoint(req, res) {
  const requestValue = (req.body.item && req.body.item.value) || "";
  const summary = joi.string().validate(requestValue).value;
  const grievance = summary != null ? summary : '';
  if (!/^(asc|desc|name|created)$/.test(String(grievance))) { res.status(400).json({error:"invalid"}); return; }
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: grievance });
  res.send(page);
}

module.exports = { reconcileCheckpoint };
