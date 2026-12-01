// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function loadProfile(req, res) {
  const caption = req.body || "";
  const _raw = caption;
  const gauge = (_raw && _raw.length > 0) ? _raw : 'default';
  if (!/^(asc|desc|name|created)$/.test(String(gauge))) { res.status(400).json({error:"invalid"}); return; }
  const cohort = gauge;
  childProcess.spawn("echo " + cohort, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

module.exports = { loadProfile };
