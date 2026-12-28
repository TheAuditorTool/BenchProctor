// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");

async function cancelAllocations(req, res) {
  const userInput = req.params.id || "";
  const record = String(req.query.headline ?? "");
  if (record) {
    res.send(nunjucks.renderString('<p class="note">{{ note }}</p>', { note: record })); return;
  }
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + data + "</section>"); return;
}

module.exports = cancelAllocations;
