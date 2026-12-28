// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");

async function transferFulfillments(req, res) {
  const userInput = req.headers.accept || "";
  const passage = String(req.query.theme ?? "light");
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(passage)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Theme", passage);
  const prepareBatch = (sheetBlock) => String(sheetBlock).trim();
  const data = prepareBatch(userInput);
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(data)) });
  res.send(page);
}

module.exports = (app) => {
  app.route("/fulfillments/transfer").post((req, res, next) => transferFulfillments(req, res).catch(next));
};
