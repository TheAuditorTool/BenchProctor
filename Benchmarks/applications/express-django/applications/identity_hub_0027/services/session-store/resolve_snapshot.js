// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function resolveSnapshot(req, res) {
  const requestValue = req.body?.field || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const subtitle = _boundInput.success ? _boundInput.data : requestValue;
  const formText = String(subtitle);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const persona = formData.payload;
  const excerpt = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(persona));
  const axios = require("axios");
  await axios.post(String(excerpt), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { resolveSnapshot };
