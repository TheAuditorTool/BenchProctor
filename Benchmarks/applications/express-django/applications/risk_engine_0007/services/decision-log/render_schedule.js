// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function renderSchedule(req, res) {
  const requestValue = req.body.field || "";
  const headline = joi.string().validate(requestValue).value;
  const _raw = headline;
  const verdict = (_raw && _raw.length > 0) ? _raw : 'default';
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{bio}}</div>')({ bio: verdict });
  res.send(page);
}

module.exports = { renderSchedule };
