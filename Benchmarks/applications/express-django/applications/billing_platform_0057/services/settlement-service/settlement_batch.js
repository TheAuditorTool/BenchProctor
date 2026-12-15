// SPDX-License-Identifier: Apache-2.0

async function runSettlement(req, res) {
  const caption = req.headers.origin || "";
  const _input = String(caption);
  let remittance;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': remittance = _input.normalize('NFC'); break;
    default: remittance = _input; break;
  }
  const _gateUrl = String(remittance);
  let _gateOrigin = "";
  try { const _gateTarget = new URL(_gateUrl); if (_gateTarget.username === "" && _gateTarget.password === "") { _gateOrigin = _gateTarget.protocol + "//" + _gateTarget.hostname + ":" + (_gateTarget.port || (_gateTarget.protocol === "https:" ? "443" : "80")); } } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (/[\x00-\x20\x7f\\]/.test(_gateUrl) || !/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_gateOrigin)) { res.status(403).json({error:"host not allowed"}); return; }
  await fetch("http://tax-calculator:8000/compute_tax", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({billing_payload: remittance})});
  res.json({ done: true });
}

module.exports = { runSettlement };
