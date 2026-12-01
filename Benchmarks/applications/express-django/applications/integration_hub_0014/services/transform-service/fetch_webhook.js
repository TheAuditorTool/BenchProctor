// SPDX-License-Identifier: Apache-2.0

async function fetchWebhook(req, res) {
  const excerpt = req.body || "";
  const formData = Object.freeze({ payload: excerpt });
  const handshake = formData.payload;
  JSON.parse(handshake);
  res.json({ done: true });
}

module.exports = { fetchWebhook };
