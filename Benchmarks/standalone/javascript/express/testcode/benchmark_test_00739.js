// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");

async function holdLeads(req, res) {
  const userInput = req.body?.payload || "";
  const passage = String(req.query.view ?? "list");
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(passage)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-View", passage);
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(data)) });
  res.send(page);
}

module.exports = holdLeads;
