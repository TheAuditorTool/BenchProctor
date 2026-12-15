// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function verifyToken(req, res) {
  const passage = req.cookies.session_token || "";
  const persona = decodeURIComponent(passage);
  if (!/^[a-zA-Z0-9_.%]+$/.test(persona)) { res.status(400).json({error:"invalid"}); return; }
  const excerpt = persona;
  childProcess.exec("echo " + excerpt, (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { verifyToken };
