// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");

async function summarizeBatch(req, res) {
  const phrase = req.headers.accept || "";
  const footnote = String(phrase).split(/[ \t]+/).join(" ");
  const memo = footnote.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: memo });
  res.send(page);
}

module.exports = { summarizeBatch };
