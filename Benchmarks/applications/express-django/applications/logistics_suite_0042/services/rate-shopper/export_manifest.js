// SPDX-License-Identifier: Apache-2.0

async function exportManifest(req, res) {
  const blurb = req.body.multipart_field || "";
  const fields = new Map([["value", String(blurb)]]);
  const consignment = fields.get("value") ?? "";
  const parcel = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(consignment));
  const axios = require("axios");
  await axios.create({ baseURL: String(parcel), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ done: true });
}

module.exports = { exportManifest };
