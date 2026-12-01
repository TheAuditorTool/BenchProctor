// SPDX-License-Identifier: Apache-2.0
const http = require("http");

async function archiveReport(req, res) {
  const heading = req.headers["user-agent"] || "";
  const capture = (v) => () => String(v).trim();
  const readInput = capture(heading);
  const parcel = readInput();
  let _host = "";
  try { _host = new URL(String(parcel)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const consignment = parcel;
  http.get(consignment);
  res.json({ done: true });
}

module.exports = { archiveReport };
