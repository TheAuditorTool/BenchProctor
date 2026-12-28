// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");

async function formatProfile(req, res) {
  const transcript = (await require("./shared").mq.receive("app-events"));
  const byline = Buffer.from(transcript, "base64").toString();
  const reportSpecs = jsYaml.loadAll(String(byline), null, { schema: jsYaml.JSON_SCHEMA });
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}

module.exports = { formatProfile };
