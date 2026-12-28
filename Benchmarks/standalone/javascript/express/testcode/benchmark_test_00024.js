// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");
const zod = require("zod");

async function reassignAddresses(req, res) {
  const requestValue = req.headers.referer || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = userInput != null ? userInput : '';
  const reportSpecs = jsYaml.loadAll(String(data), null, { schema: jsYaml.JSON_SCHEMA });
  res.json({ titles: reportSpecs.map((spec) => String(spec?.title ?? "")) }); return;
}

module.exports = { reassignAddresses };
