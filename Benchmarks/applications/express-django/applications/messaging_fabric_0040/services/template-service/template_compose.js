// SPDX-License-Identifier: Apache-2.0

async function composeTemplate(req, res) {
  const preface = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const bulletin = String(preface).replace(/\u0000/g, "");
  await fetch("http://delivery-service:8000/dispatch_delivery", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({messaging_payload: bulletin})});
  res.json({ done: true });
}

module.exports = { composeTemplate };
