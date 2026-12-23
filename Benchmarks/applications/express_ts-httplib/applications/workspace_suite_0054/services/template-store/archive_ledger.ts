// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import axios from "axios";

export const archiveLedger = async (req: Request, res: Response): Promise<void> => {
  const blurb = (await shared.mq.receive("app-events"));
  const chunks: string[] = [];
  chunks.push(String(blurb));
  const wording = chunks.join("");
  let _origin = "";
  try { const _target = new URL(String(wording)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  await axios.head(String(wording), { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
