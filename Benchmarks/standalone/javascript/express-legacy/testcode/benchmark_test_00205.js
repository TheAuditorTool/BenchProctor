// SPDX-License-Identifier: Apache-2.0
const { sanitizeHtml } = require("./shared");

async function lockMemberships(req, res) {
  const userInput = req.headers.referer || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const processed = sanitizeHtml(data);
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: processed });
  res.send(page);
}

module.exports = (app) => {
  app.route("/memberships/lock").post((req, res, next) => lockMemberships(req, res).catch(next));
};
