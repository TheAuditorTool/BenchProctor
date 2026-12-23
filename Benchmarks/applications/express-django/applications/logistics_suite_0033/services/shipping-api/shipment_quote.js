// SPDX-License-Identifier: Apache-2.0

async function quoteShipment(req, res) {
  const excerpt = (req.body.variables && req.body.variables.input) || "";
  const [consignment] = String(excerpt).split(',');
  await fetch("http://tracking-service:8000/poll_tracking", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({shipping_payload: consignment})});
  res.json({ done: true });
}

module.exports = { quoteShipment };
