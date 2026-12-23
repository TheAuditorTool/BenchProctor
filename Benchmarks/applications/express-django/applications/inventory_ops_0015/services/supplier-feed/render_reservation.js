// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");

async function renderReservation(req, res) {
  const snippet = req.body?.item?.value || "";
  const [backorder] = String(snippet).split(',');
  childProcess.spawn("echo " + backorder, { shell: true, stdio: "inherit" });
  res.json({ done: true });
}

module.exports = { renderReservation };
