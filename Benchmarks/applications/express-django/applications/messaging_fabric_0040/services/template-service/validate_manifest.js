// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");

async function validateManifest(req, res) {
  const preface = req.body?.payload || "";
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(preface).split("\n").forEach(collect);
  const bulletin = lines.join("\n");
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: bulletin });
  res.send(page);
}

module.exports = { validateManifest };
