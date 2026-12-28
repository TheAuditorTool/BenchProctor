// SPDX-License-Identifier: Apache-2.0
const isoDompurify = require("isomorphic-dompurify");
const marked = require("marked");

async function planPickups(req, res) {
  const userInput = req.body?.payload || "";
  const data = userInput != null ? userInput : '';
  const processed = isoDompurify.sanitize(String(marked.parse(String(data))));
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: processed });
  res.send(page);
}

module.exports = { planPickups };
