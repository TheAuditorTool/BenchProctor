// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function fetchPolicy(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const synopsis = _boundInput.success ? _boundInput.data : requestValue;
  const payload = { raw: synopsis, get value() { return String(this.raw).normalize("NFC"); } };
  const montage = payload.value;
  const rendition = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(montage));
  const axios = require("axios");
  await axios.post(String(rendition), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { fetchPolicy };
