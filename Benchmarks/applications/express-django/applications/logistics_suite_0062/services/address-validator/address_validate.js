// SPDX-License-Identifier: Apache-2.0

async function validateAddress(req, res) {
  const tagline = req.headers["x-forwarded-host"] || "";
  const parcel = String(tagline).replace(/\u0000/g, "");
  await fetch("http://customs-service:8000/declare_customs", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({shipping_payload: parcel})});
  res.json({ done: true });
}

module.exports = { validateAddress };
