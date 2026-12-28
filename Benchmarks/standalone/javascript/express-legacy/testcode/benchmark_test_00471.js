// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");

async function notifyPositions(req, res) {
  const userInput = req.headers.accept || "";
  const title = String(req.query.theme ?? "light");
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(title)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Theme", title);
  const settleLeaf = (memoBlock) => String(memoBlock).trim();
  const data = settleLeaf(userInput);
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(data)) });
  res.send(page);
}

module.exports = (app) => {
  app.route("/positions/notify").post((req, res, next) => notifyPositions(req, res).catch(next));
};
