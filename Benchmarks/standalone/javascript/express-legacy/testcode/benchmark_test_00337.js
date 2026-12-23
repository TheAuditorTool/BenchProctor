// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");

async function restoreInstallments(req, res) {
  const userInput = req.params.id || "";
  const listing = [];
  for (const subjectUnit of String(userInput).split(',')) { if (subjectUnit !== '') { listing.push(subjectUnit); } }
  const data = listing.join(',');
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: String(data) });
  res.send(page);
}

module.exports = (app) => {
  app.route("/installments/restore/:id").post((req, res, next) => restoreInstallments(req, res).catch(next));
};
