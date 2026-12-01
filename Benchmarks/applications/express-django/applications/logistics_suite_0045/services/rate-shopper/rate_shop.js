// SPDX-License-Identifier: Apache-2.0

async function shopRate(req, res) {
  const preface = req.params.id || "";
  const parcel = preface != null ? preface : '';
  await fetch("http://carrier-gateway:8000/dispatch_carrier", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({shipping_payload: parcel})});
  res.json({ done: true });
}

module.exports = { shopRate };
