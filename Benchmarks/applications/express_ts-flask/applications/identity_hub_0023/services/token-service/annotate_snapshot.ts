// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const annotateSnapshot = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.headers["x-forwarded-host"] as string) || "";
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(subtitle) });
  const persona = options.value;
  let _origin = "";
  try { const _target = new URL(String(persona)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  await axios.head(String(persona), { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
