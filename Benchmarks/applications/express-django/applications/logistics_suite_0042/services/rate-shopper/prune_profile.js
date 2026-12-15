// SPDX-License-Identifier: Apache-2.0

async function pruneProfile(req, res) {
  const blurb = req.body || "";
  const tokens = String(blurb).split(',').filter((t) => t.length > 0);
  const consignment = tokens.join(' ');
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(consignment)) { res.status(400).json({error:"invalid"}); return; }
  const parcel = consignment;
  res.send("<div>" + parcel + "</div>");
}

module.exports = { pruneProfile };
