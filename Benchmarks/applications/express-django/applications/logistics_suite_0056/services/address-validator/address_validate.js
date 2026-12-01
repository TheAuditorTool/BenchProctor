// SPDX-License-Identifier: Apache-2.0

async function validateAddress(req, res) {
  const snippet = req.headers.host || "";
  const parcel = `${snippet}`;
  await fetch("http://manifest-builder:8000/build_manifest", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({shipping_payload: parcel})});
  res.json({ done: true });
}

module.exports = { validateAddress };
