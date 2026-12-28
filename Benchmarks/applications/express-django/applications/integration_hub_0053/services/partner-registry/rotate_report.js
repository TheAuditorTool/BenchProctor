// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const nunjucks = require("nunjucks");

async function rotateReport(req, res) {
  const wording = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(wording).split("\n").forEach(collect);
  const handshake = lines.join("\n");
  const footnote = handshake.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(footnote)) });
  res.send(page);
}

module.exports = { rotateReport };
