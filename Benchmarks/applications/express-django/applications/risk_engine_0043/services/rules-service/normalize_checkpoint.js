// SPDX-License-Identifier: Apache-2.0

async function normalizeCheckpoint(req, res) {
  const notice = req.body || "";
  const verdict = String(notice).replace(/\u0000/g, "");
  res.send("<div>" + verdict + "</div>");
}

module.exports = { normalizeCheckpoint };
