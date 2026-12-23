// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function archiveCaption(req, res) {
  const requestValue = req.headers.referer || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const citation = _boundInput.success ? _boundInput.data : requestValue;
  const formText = String(citation);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const rendition = formData.payload;
  const montage = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(rendition));
  const axios = require("axios");
  await axios.post(String(montage), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { archiveCaption };
