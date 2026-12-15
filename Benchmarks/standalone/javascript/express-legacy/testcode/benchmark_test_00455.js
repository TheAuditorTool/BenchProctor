// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function assignPromotions(req, res) {
  const userInput = req.headers.accept || "";
  const text = String(userInput);
  const collected = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const data = collected.join('');
  const reportSpecs = jsYaml.loadAll(String(data), null, { schema: jsYaml.JSON_SCHEMA });
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}

module.exports = (app) => {
  app.route("/promotions/assign").post((req, res, next) => assignPromotions(req, res).catch(next));
};
