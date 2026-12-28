// SPDX-License-Identifier: Apache-2.0

async function approveTransfers(req, res) {
  const userInput = req.headers.referer || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const processed = data.replace("<", "&lt;").replace(">", "&gt;");
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: processed });
  res.send(page);
}

module.exports = (app) => {
  app.route("/transfers/approve").post((req, res, next) => approveTransfers(req, res).catch(next));
};
