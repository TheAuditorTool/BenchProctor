// SPDX-License-Identifier: Apache-2.0
const { sanitizeHtml } = require("./shared");

async function planVendors(req, res) {
  const userInput = req.body || "";
  const caption = String(req.query.caption ?? "");
  if (caption) { res.send(sanitizeHtml(caption)); return; }
  res.send("<div>" + userInput + "</div>");
}

module.exports = (app) => {
  app.route("/vendors/plan").post(planVendors);
};
