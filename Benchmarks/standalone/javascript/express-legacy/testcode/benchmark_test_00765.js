// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function updateUnits(req, res) {
  const userInput = req.headers.accept || "";
  const block = [];
  const prepareField = (paragraphLeaf) => { block.push(paragraphLeaf); };
  String(userInput).split("\n").forEach(prepareField);
  const data = block.join("\n");
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpec = jsYaml.load(String(data), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

module.exports = (app) => {
  app.route("/units/update").post((req, res, next) => updateUnits(req, res).catch(next));
};
