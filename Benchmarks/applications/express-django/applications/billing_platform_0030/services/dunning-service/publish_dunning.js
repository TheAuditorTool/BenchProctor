// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");
const zod = require("zod");

async function publishDunning(req, res) {
  const requestValue = req.headers.authorization || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const snippet = _boundInput.success ? _boundInput.data : requestValue;
  function normalize(value) { return String(value).normalize("NFC"); }
  const arrears = normalize(snippet);
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: arrears });
  res.send(page);
}

module.exports = { publishDunning };
