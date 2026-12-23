// SPDX-License-Identifier: Apache-2.0
const jsYaml = require("js-yaml");
const zod = require("zod");

async function archiveReport(req, res) {
  const requestValue = req.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const subtitle = _boundInput.success ? _boundInput.data : requestValue;
  const formText = String(subtitle);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const persona = formData.payload;
  const reportSpec = jsYaml.load(String(persona), { schema: jsYaml.JSON_SCHEMA });
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}

module.exports = { archiveReport };
