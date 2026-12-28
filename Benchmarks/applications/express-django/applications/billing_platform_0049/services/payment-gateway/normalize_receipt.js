// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");
const zod = require("zod");

async function normalizeReceipt(req, res) {
  const requestValue = req.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const citation = _boundInput.success ? _boundInput.data : requestValue;
  const received = { value: String(citation), receivedAt: Date.now() };
  const { value: dunning } = received;
  const jsYamlJsTypes = require("js-yaml-js-types");
  const reportSpec = jsYaml.load(String(dunning), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

module.exports = { normalizeReceipt };
