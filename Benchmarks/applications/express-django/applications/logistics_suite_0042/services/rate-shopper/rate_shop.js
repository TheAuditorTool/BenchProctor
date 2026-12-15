// SPDX-License-Identifier: Apache-2.0

async function shopRate(req, res) {
  const blurb = req.headers["x-forwarded-host"] || "";
  const [consignment] = String(blurb).split(',');
  await fetch("http://manifest-builder:8000/build_manifest", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({shipping_payload: consignment})});
  res.json({ done: true });
}

module.exports = { shopRate };
