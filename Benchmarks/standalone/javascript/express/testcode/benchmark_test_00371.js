// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");

async function reopenGuests(req, res) {
  const userInput = req.body?.payload || "";
  const record = String(req.query.view ?? "list");
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(record)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-View", record);
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const processed = data.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(processed)) });
  res.send(page);
}

module.exports = (app) => {
  app.route("/guests/reopen").post(reopenGuests);
};
