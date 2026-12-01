// SPDX-License-Identifier: Apache-2.0

async function rotateThreshold(req, res) {
  const memo = process.env.INTEGRATIONS_INPUT_0028 || "";
  let handshake;
  const onInput = (v) => { handshake = v; };
  onInput(memo);
  const axios = require("axios");
  const outbound = { method: "get", url: String(handshake), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { rotateThreshold };
