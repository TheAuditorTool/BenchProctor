// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const { sanitizeHtml } = require("./shared");

async function summarizeAssets(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const processed = sanitizeHtml(userInput);
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: processed });
  res.send(page);
}

module.exports = { summarizeAssets };
