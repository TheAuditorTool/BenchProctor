// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function buildBundle(req, res) {
  const footnote = req.cookies.session_token || "";
  const formData = Object.freeze({ payload: footnote });
  const bulletin = formData.payload;
  const reportSpec = jsYaml.load(String(bulletin), { schema: jsYaml.JSON_SCHEMA });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

module.exports = { buildBundle };
