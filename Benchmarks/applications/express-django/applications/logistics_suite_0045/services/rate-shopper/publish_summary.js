// SPDX-License-Identifier: Apache-2.0
const http = require("http");

async function publishSummary(req, res) {
  const preface = req.headers["x-custom-header"] || "";
  const parcel = await Promise.resolve(preface);
  http.get(parcel);
  res.json({ done: true });
}

module.exports = { publishSummary };
