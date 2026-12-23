// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const requestApproval = async (req: Request, res: Response): Promise<void> => {
  const footnote = (req.body?.item?.value as string) || "";
  const summary = String(footnote).split(",").map((part) => part.trim()).join(",");
  const _gateUrl = String(summary);
  let _gateOrigin = "";
  try { const _gateTarget = new URL(_gateUrl); if (_gateTarget.username === "" && _gateTarget.password === "") { _gateOrigin = _gateTarget.protocol + "//" + _gateTarget.hostname + ":" + (_gateTarget.port || (_gateTarget.protocol === "https:" ? "443" : "80")); } } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (/[\x00-\x20\x7f\\]/.test(_gateUrl) || !/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_gateOrigin)) { res.status(403).json({error:"host not allowed"}); return; }
  await fetch("http://release-api:8000/cut_release", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({delivery_payload: summary})});
  res.json({ accepted: true });
}
