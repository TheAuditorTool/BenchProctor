// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function fetchSummary(req, res) {
  const requestValue = (req.body.item && req.body.item.value) || "";
  const note = joi.string().validate(requestValue).value;
  const footnote = String(note).replace(/\u0000/g, "");
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: footnote });
  res.send(page);
}

module.exports = { fetchSummary };
