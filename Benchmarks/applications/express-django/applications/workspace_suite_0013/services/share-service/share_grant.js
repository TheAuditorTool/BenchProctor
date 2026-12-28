// SPDX-License-Identifier: Apache-2.0

async function grantShare(req, res) {
  const notice = req.headers.origin || "";
  const _input = String(notice);
  let memo;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': memo = _input.normalize('NFC'); break;
    default: memo = _input; break;
  }
  const _gateUrl = String(memo);
  let _gateOrigin = "";
  try { const _gateTarget = new URL(_gateUrl); if (_gateTarget.username === "" && _gateTarget.password === "") { _gateOrigin = _gateTarget.protocol + "//" + _gateTarget.hostname + ":" + (_gateTarget.port || (_gateTarget.protocol === "https:" ? "443" : "80")); } } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (/[\x00-\x20\x7f\\]/.test(_gateUrl) || !/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_gateOrigin)) { res.status(403).json({error:"host not allowed"}); return; }
  await fetch("http://document-collab:8000/edit_document", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({workspace_payload: memo})});
  res.json({ done: true });
}

module.exports = { grantShare };
