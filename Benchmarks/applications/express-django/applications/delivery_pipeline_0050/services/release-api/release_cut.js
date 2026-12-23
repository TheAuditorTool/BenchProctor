// SPDX-License-Identifier: Apache-2.0

async function cutRelease(req, res) {
  const headline = process.env.DELIVERY_INPUT_0050 || "";
  await fetch("http://approval-gate:8000/request_approval", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({delivery_payload: headline})});
  res.json({ done: true });
}

module.exports = { cutRelease };
