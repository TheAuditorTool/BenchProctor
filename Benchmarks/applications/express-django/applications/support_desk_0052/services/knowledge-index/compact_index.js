// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function compactIndex(req, res) {
  const requestValue = req.cookies.session_token || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const blurb = _boundInput.success ? _boundInput.data : requestValue;
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(blurb).split("\n").forEach(collect);
  const inquiry = lines.join("\n");
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: inquiry });
  res.send(page);
}

module.exports = { compactIndex };
