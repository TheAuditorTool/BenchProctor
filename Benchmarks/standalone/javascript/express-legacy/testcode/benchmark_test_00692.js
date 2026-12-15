// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function prioritizeKits(req, res) {
  const userInput = req.cookies.session_token || "";
  const received = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = received;
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpec = jsYaml.load(String(data), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

module.exports = { prioritizeKits };
