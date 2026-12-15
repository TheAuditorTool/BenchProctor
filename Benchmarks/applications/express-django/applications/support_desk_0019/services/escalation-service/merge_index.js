// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const jsYaml = require("js-yaml");

async function mergeIndex(req, res) {
  const note = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(note) });
  const grievance = options.value;
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpec = jsYaml.load(String(grievance), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

module.exports = { mergeIndex };
