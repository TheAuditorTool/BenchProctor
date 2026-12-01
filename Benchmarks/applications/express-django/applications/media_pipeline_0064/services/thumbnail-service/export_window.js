// SPDX-License-Identifier: Apache-2.0

async function exportWindow(req, res) {
  const caption = req.query.id || "";
  const montage = caption != null ? caption : '';
  if (!/^(asc|desc|name|created)$/.test(String(montage))) { res.status(400).json({error:"invalid"}); return; }
  const rendition = montage;
  res.send("<div>" + rendition + "</div>");
}

module.exports = { exportWindow };
