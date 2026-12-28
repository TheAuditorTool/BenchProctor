// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");
const zod = require("zod");

async function buildWindow(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const tagline = _boundInput.success ? _boundInput.data : requestValue;
  const page = nunjucks.renderString('<div class="bio">{{ bio }}</div>', { bio: tagline });
  res.send(page);
}

module.exports = { buildWindow };
