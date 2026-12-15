// SPDX-License-Identifier: Apache-2.0
const { sanitizeHtml } = require("./shared");

async function assignAppointments(req, res) {
  const userInput = req.headers["user-agent"] || "";
  const caption = String(req.query.caption ?? "");
  if (caption) { res.send(sanitizeHtml(caption)); return; }
  const _raw = userInput;
  const data = (_raw && _raw.length > 0) ? _raw : 'default';
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + data + "</section>"); return;
}

module.exports = { assignAppointments };
