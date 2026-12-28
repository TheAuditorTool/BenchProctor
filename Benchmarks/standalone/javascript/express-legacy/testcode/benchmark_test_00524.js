// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");
const zod = require("zod");

async function listWarranties(req, res) {
  const requestValue = req.headers.authorization || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = `${userInput}`;
  const processed = data.replace("<", "&lt;").replace(">", "&gt;");
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: processed });
  res.send(page);
}

module.exports = { listWarranties };
