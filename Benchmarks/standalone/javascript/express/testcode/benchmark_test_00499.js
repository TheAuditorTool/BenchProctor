// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");

async function reconcileMenus(req, res) {
  const userInput = req.headers["x-custom-header"] || "";
  const entry = String(req.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(entry))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Sort", entry);
  const data = String(userInput).replace(/\u0000/g, "");
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: data });
  res.send(page);
}

module.exports = { reconcileMenus };
