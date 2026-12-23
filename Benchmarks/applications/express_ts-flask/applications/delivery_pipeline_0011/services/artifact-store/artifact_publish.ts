// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const publishArtifact = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.headers.origin as string) || "";
  const _input = String(passage);
  let phrase;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': phrase = _input.normalize('NFC'); break;
    default: phrase = _input; break;
  }
  const _gateUrl = String(phrase);
  let _gateOrigin = "";
  try { const _gateTarget = new URL(_gateUrl); if (_gateTarget.username === "" && _gateTarget.password === "") { _gateOrigin = _gateTarget.protocol + "//" + _gateTarget.hostname + ":" + (_gateTarget.port || (_gateTarget.protocol === "https:" ? "443" : "80")); } } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (/[\x00-\x20\x7f\\]/.test(_gateUrl) || !/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_gateOrigin)) { res.status(403).json({error:"host not allowed"}); return; }
  await fetch("http://environment-registry:8000/register_environment", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({delivery_payload: phrase})});
  res.json({ accepted: true });
}
