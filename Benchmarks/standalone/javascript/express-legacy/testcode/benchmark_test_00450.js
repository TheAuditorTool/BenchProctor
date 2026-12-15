// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");
const joi = require("joi");
const { sanitizeHtml } = require("./shared");

async function suspendVendors(req, res) {
  const requestValue = req.body.field || "";
  const userInput = joi.string().validate(requestValue).value;
  const caption = String(req.query.caption ?? "");
  if (caption) { res.send(sanitizeHtml(caption)); return; }
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: data });
  res.send(page);
}

module.exports = { suspendVendors };
