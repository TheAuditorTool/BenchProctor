// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function fetchPayout(req, res) {
  const remark = req.headers.referer || "";
  const trim = (v) => String(v).trim();
  const remittance = trim(remark);
  childProcess.spawn("echo " + remittance, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

module.exports = { fetchPayout };
