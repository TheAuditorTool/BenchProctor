// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function formatShipment(req, res) {
  const transcript = req.cookies.session_token || "";
  const parcel = String(transcript).replace(/\u0000/g, "");
  if (!/^(asc|desc|name|created)$/.test(String(parcel))) { res.status(400).json({error:"invalid"}); return; }
  const consignment = parcel;
  childProcess.exec("echo " + consignment, (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { formatShipment };
