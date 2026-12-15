// SPDX-License-Identifier: Apache-2.0

async function createLabel(req, res) {
  const phrase = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _raw = phrase;
  const parcel = (_raw && _raw.length > 0) ? _raw : 'default';
  await fetch("http://carrier-gateway:8000/dispatch_carrier", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({shipping_payload: parcel})});
  res.json({ done: true });
}

module.exports = { createLabel };
