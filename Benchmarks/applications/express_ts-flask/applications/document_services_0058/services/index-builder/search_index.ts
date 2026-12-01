// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const indexDocument = async (req: Request, res: Response): Promise<void> => {
  const heading = (req.headers.host as string) || "";
  const addendum = `${heading}`;
  const _gateUrl = String(addendum);
  const _gateTarget = (() => { try { return new URL(_gateUrl); } catch (e) { return null; } })();
  if (!_gateTarget || !["http:", "https:"].includes(_gateTarget.protocol) || _gateTarget.username !== "" || _gateTarget.password !== "" || /[\x00-\x20\x7f\\]/.test(_gateUrl) || !["api.trustmesh.internal", "assets.trustcdn.io"].includes(_gateTarget.hostname)) { res.status(403).json({error:"host not allowed"}); return; }
  await fetch("http://template-filler:8000/fill_template", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({documents_payload: addendum})});
  res.json({ accepted: true });
}
