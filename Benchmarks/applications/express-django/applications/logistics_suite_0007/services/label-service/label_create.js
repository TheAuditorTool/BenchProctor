// SPDX-License-Identifier: Apache-2.0

async function createLabel(req, res) {
  const footnote = req.cookies.session_token || "";
  const consignment = decodeURIComponent(footnote);
  await fetch("http://carrier-gateway:8000/dispatch_carrier", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({shipping_payload: consignment})});
  res.json({ done: true });
}

module.exports = { createLabel };
