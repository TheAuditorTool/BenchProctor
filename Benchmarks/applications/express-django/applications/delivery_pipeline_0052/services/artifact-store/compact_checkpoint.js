// SPDX-License-Identifier: Apache-2.0

async function compactCheckpoint(req, res) {
  const synopsis = req.headers["x-custom-header"] || "";
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(synopsis)) { res.status(400).json({error:"invalid"}); return; }
  const preface = synopsis;
  res.send("<div>" + preface + "</div>");
}

module.exports = { compactCheckpoint };
