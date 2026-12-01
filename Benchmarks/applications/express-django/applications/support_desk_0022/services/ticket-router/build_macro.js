// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");

async function buildMacro(req, res) {
  const snippet = req.cookies.session_token || "";
  const trim = (v) => String(v).trim();
  const grievance = trim(snippet);
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(grievance)) { res.status(400).json({error:"invalid"}); return; }
  const inquiry = grievance;
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: inquiry });
  res.send(page);
}

module.exports = { buildMacro };
