// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");

async function loadReport(req, res) {
  const note = req.params.id || "";
  const footnote = note != null ? note : '';
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(footnote)) { res.status(400).json({error:"invalid"}); return; }
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: footnote });
  res.send(page);
}

module.exports = { loadReport };
