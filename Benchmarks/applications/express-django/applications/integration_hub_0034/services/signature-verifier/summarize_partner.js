// SPDX-License-Identifier: Apache-2.0
const http = require("http");

async function summarizePartner(req, res) {
  const heading = (await require("./shared").mq.receive("app-events"));
  const payload = { get value() { return heading; } };
  const handshake = payload.value;
  let _host = "";
  try { _host = new URL(String(handshake)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const caption = handshake;
  http.get(caption);
  res.json({ done: true });
}

module.exports = { summarizePartner };
