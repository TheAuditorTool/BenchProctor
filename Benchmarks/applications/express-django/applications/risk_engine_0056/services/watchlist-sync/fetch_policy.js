// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function fetchPolicy(req, res) {
  const requestValue = req.cookies.session_token || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const tagline = _boundInput.success ? _boundInput.data : requestValue;
  const grievance = Buffer.from(tagline, "base64").toString();
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: grievance });
  res.send(page);
}

module.exports = { fetchPolicy };
