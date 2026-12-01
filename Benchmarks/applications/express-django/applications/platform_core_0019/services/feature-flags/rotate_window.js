// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function rotateWindow(req, res) {
  const passage = req.query.id || "";
  const [persona] = String(passage).split(',');
  if (!/^(asc|desc|name|created)$/.test(String(persona))) { res.status(400).json({error:"invalid"}); return; }
  const handshake = persona;
  childProcess.exec("echo " + handshake, (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { rotateWindow };
