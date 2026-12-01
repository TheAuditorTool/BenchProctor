// SPDX-License-Identifier: Apache-2.0

async function transformPayload(req, res) {
  const memo = req.headers["x-forwarded-for"] || "";
  const formData = Object.freeze({ payload: memo });
  const handshake = formData.payload;
  await fetch("http://retry-service:8000/queue_retry", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({integrations_payload: handshake})});
  res.json({ done: true });
}

module.exports = { transformPayload };
