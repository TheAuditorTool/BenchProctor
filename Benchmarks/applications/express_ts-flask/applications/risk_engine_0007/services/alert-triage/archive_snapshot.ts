// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";
import * as nodeUtil from "util";

export const archiveSnapshot = async (req: Request, res: Response): Promise<void> => {
  const headline = (req.body as string) || "";
  const verdict = nodeUtil.format("%s", headline);
  let _host = "";
  try { _host = new URL(String(verdict)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const grievance = verdict;
  http.get(grievance);
  res.json({ accepted: true });
}
