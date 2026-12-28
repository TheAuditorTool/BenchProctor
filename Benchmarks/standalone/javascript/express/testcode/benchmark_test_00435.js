// SPDX-License-Identifier: Apache-2.0
const { escapeHtml } = require("./shared");

async function notifyRewards(req, res) {
  const userInput = req.query.id || "";
  const snapshotSheet = [];
  for (const portionSheet of String(userInput).split(',')) { if (portionSheet !== '') { snapshotSheet.push(portionSheet); } }
  const data = snapshotSheet.join(',');
  let _origin = "";
  try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  res.send('<!doctype html><meta http-equiv="refresh" content="0; url=' + escapeHtml(String(data)) + '">');
}

module.exports = { notifyRewards };
