// SPDX-License-Identifier: Apache-2.0
const http = require("http");

async function summarizeManifest(req, res) {
  const note = (await require("./shared").mq.receive("app-events"));
  const blurb = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(note));
  http.get(blurb);
  res.json({ done: true });
}

module.exports = { summarizeManifest };
