// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";

export const buildManifest = async (req: Request, res: Response): Promise<void> => {
  const blurb = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
  const pending: string[] = String(blurb).split(',');
  const collected: string[] = [];
  while (pending.length) { collected.push(pending.shift() ?? ""); }
  const inquiry: string = collected.join(',');
  let _host = "";
  try { _host = new URL(String(inquiry)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const grievance = inquiry;
  http.get(grievance);
  res.json({ accepted: true });
}
