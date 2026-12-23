// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

async function pruneHeader(req, res) {
  const transcript = (await require("./shared").mq.receive("app-events"));
  const handshake = nodeUtil.format("%s", transcript);
  const axios = require("axios");
  await axios.create({ baseURL: String(handshake), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ done: true });
}

module.exports = { pruneHeader };
