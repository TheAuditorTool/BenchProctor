// SPDX-License-Identifier: Apache-2.0

async function buildManifest(req, res) {
  const wording = req.body || "";
  const parcel = wording != null ? wording : '';
  await fetch("http://carrier-gateway:8000/dispatch_carrier", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({shipping_payload: parcel})});
  res.json({ done: true });
}

module.exports = { buildManifest };
