// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function splitFleets(req, res) {
  const userInput = req.body || "";
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpecs = jsYaml.loadAll(String(data), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}

module.exports = (app) => {
  app.route("/fleets/split").post(splitFleets);
};
