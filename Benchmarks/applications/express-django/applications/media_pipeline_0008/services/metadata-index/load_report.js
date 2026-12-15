// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");
const joi = require("joi");

async function loadReport(req, res) {
  const requestValue = req.body?.item?.value || "";
  const note = joi.string().validate(requestValue).value;
  const montage = String(note).replace(/\u0000/g, "");
  const rendition = montage.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: rendition });
  res.send(page);
}

module.exports = { loadReport };
