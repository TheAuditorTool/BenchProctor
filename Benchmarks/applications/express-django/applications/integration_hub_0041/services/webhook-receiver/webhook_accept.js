// SPDX-License-Identifier: Apache-2.0

async function acceptWebhook(req, res) {
  const synopsis = req.body.multipart_field || "";
  const handshake = String(synopsis).split(/[ \t]+/).join(" ");
  await fetch("http://partner-registry:8000/register_partner", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({integrations_payload: handshake})});
  res.json({ done: true });
}

module.exports = { acceptWebhook };
