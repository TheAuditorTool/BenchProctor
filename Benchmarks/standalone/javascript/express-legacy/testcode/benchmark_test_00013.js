// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");

async function updateMenus(req, res) {
  const userInput = req.headers["x-forwarded-for"] || "";
  const noteParam = String(req.query.note ?? "");
  if (noteParam) {
    const noteProcessed = noteParam.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
    res.send("<p>" + noteProcessed + "</p>"); return;
  }
  const data = userInput != null ? userInput : '';
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: data });
  res.send(page);
}

module.exports = (app) => {
  app.route("/menus/update").post((req, res, next) => updateMenus(req, res).catch(next));
};
