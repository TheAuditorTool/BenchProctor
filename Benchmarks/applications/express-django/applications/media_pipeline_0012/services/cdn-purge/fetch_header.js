// SPDX-License-Identifier: Apache-2.0

async function fetchHeader(req, res) {
  const passage = req.body?.multipart_field || "";
  const [rendition] = String(passage).split(',');
  const montage = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(rendition));
  const axios = require("axios");
  const outbound = { method: "get", url: String(montage), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { fetchHeader };
