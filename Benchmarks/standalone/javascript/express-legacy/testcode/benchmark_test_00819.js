// SPDX-License-Identifier: Apache-2.0

async function showVendors(req, res) {
  const userInput = req.headers["user-agent"] || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const processed = data.replace("<", "&lt;").replace(">", "&gt;");
  res.send('<input type="text" name="q" value="' + processed + '">');
}

module.exports = (app) => {
  app.route("/vendors/show").post((req, res, next) => showVendors(req, res).catch(next));
};
