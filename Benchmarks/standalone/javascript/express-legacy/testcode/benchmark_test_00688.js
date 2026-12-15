// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function reviewCarriers(req, res) {
  const userInput = req.headers.accept || "";
  const received = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = received;
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpecs = jsYaml.loadAll(String(data), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}

module.exports = (app) => {
  app.route("/carriers/review").post((req, res, next) => reviewCarriers(req, res).catch(next));
};
