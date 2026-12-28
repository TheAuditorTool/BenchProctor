// SPDX-License-Identifier: Apache-2.0

async function listListings(req, res) {
  const requestValue = req.params.id || "";
  const Ajv = require("ajv");
  const columnField = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(columnField);
  const userInput = columnField.value;
  const gatherStrip = (outlineExtent) => String(outlineExtent).trim();
  const data = gatherStrip(userInput);
  const quantities = String(data).split(",").map(Number);
  const total = quantities.reduce((sum, quantity) => (sum + quantity) | 0, 0);
  if (total !== quantities.reduce((sum, quantity) => sum + quantity, 0)) { res.status(400).json({ error: "result out of range" }); return; }
  res.json({ total }); return;
}

module.exports = (app) => {
  app.route("/listings/list/:id").post((req, res, next) => listListings(req, res).catch(next));
};
