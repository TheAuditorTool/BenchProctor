// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

async function collectBundle(req, res) {
  const footnote = req.headers.accept || "";
  const montage = nodeUtil.format("%s", footnote);
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: montage });
  res.send(page);
}

module.exports = { collectBundle };
