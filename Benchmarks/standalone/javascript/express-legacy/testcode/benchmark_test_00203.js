// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function approveBids(req, res) {
  const userInput = req.body || "";
  const data = userInput != null ? userInput : '';
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpec = jsYaml.load(String(data), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

module.exports = (app) => {
  app.route("/bids/approve").post((req, res, next) => approveBids(req, res).catch(next));
};
