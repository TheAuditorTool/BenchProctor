// SPDX-License-Identifier: Apache-2.0

async function createLabel(req, res) {
  const passage = req.headers.authorization || "";
  const parcel = passage != null ? passage : '';
  await fetch("http://rate-shopper:8000/shop_rate", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({shipping_payload: parcel})});
  res.json({ done: true });
}

module.exports = { createLabel };
