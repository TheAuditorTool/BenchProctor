// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");

async function loadArtifact(req, res) {
  const synopsis = (await (await fetch("https://api.partner.example/v1/records")).json()).data || "";
  let citation;
  try { citation = JSON.parse(synopsis).value || ""; }
  catch (e) { citation = String(synopsis); }
  nodeSerialize.unserialize(citation);
  res.json({ done: true });
}

module.exports = { loadArtifact };
