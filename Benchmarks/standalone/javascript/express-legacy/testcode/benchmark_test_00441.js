// SPDX-License-Identifier: Apache-2.0
const { renderMarkdown } = require("./shared");

async function pauseSuppliers(req, res) {
  const userInput = req.body || "";
  const caption = String(req.query.caption ?? "");
  if (caption) { res.send(renderMarkdown(caption)); return; }
  const data = new TextDecoder("utf-8").decode(Buffer.from(userInput, "utf-8"));
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: data });
  res.send(page);
}

module.exports = { pauseSuppliers };
