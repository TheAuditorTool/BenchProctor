// SPDX-License-Identifier: Apache-2.0

async function dispatchCarrier(req, res) {
  const excerpt = req.query.id || "";
  const _raw = excerpt;
  const consignment = (_raw && _raw.length > 0) ? _raw : 'default';
  await fetch("http://manifest-builder:8000/build_manifest", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({shipping_payload: consignment})});
  res.json({ done: true });
}

module.exports = { dispatchCarrier };
