// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const jsYaml = require("js-yaml");
const zod = require("zod");

async function rotateDigest(req, res) {
  const requestValue = req.headers["x-forwarded-for"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const caption = _boundInput.success ? _boundInput.data : requestValue;
  const bulletin = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", caption);
  const reportSpec = jsYaml.load(String(bulletin), { schema: jsYaml.CORE_SCHEMA });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

module.exports = { rotateDigest };
