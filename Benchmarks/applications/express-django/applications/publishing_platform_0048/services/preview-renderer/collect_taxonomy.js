// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function collectTaxonomy(req, res) {
  const requestValue = req.params.id || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const phrase = _boundInput.success ? _boundInput.data : requestValue;
  function normalize(value) { return String(value).normalize("NFC"); }
  const addendum = normalize(phrase);
  const byline = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(addendum));
  const axios = require("axios");
  await axios.post(String(byline), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { collectTaxonomy };
