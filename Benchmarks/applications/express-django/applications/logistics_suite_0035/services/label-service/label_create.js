// SPDX-License-Identifier: Apache-2.0

async function createLabel(req, res) {
  const phrase = req.headers.origin || "";
  const capture = (v) => () => String(v).trim();
  const readInput = capture(phrase);
  const parcel = readInput();
  await fetch("http://carrier-gateway:8000/dispatch_carrier", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({shipping_payload: parcel})});
  res.json({ done: true });
}

module.exports = { createLabel };
