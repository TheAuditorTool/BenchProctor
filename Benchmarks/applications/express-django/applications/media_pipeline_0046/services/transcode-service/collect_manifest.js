// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");

async function collectManifest(req, res) {
  const remark = req.headers["x-custom-header"] || "";
  const trim = (v) => String(v).trim();
  const montage = trim(remark);
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(montage)) { res.status(400).json({error:"invalid"}); return; }
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: montage });
  res.send(page);
}

module.exports = { collectManifest };
