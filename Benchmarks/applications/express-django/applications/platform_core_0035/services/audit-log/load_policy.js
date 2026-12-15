// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const joi = require("joi");

async function loadPolicy(req, res) {
  const requestValue = req.query.id || "";
  const subject = joi.string().validate(requestValue).value;
  const tokens = String(subject).split(',').filter((t) => t.length > 0);
  const persona = tokens.join(' ');
  if (!/^(asc|desc|name|created)$/.test(String(persona))) { res.status(400).json({error:"invalid"}); return; }
  const handshake = persona;
  childProcess.spawn("echo " + handshake, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

module.exports = { loadPolicy };
