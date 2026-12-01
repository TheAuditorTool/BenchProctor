// SPDX-License-Identifier: Apache-2.0

async function annotateBatch(req, res) {
  const subject = req.params.id || "";
  const rendition = String(subject).split(/[ \t]+/).join(" ");
  if (!/^(asc|desc|name|created)$/.test(String(rendition))) { res.status(400).json({error:"invalid"}); return; }
  const montage = rendition;
  res.send("<div>" + montage + "</div>");
}

module.exports = { annotateBatch };
