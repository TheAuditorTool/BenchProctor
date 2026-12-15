// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function enrichPolicy(req, res) {
  const notice = process.env.IDENTITY_INPUT_0017 || "";
  const tokens = String(notice).split(',').filter((t) => t.length > 0);
  const persona = tokens.join(' ');
  if (!/^[a-zA-Z0-9_.%]+$/.test(persona)) { res.status(400).json({error:"invalid"}); return; }
  const subject = persona;
  childProcess.exec("echo " + subject, (_err, stdout) => console.log(stdout));
  res.json({ done: true });
}

module.exports = { enrichPolicy };
