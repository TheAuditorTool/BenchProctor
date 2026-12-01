// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";

export const verifyHeader = async (req: Request, res: Response): Promise<void> => {
  const synopsis = (req.headers["user-agent"] as string) || "";
  const summary = String(synopsis).slice(0, 200);
  let _host = "";
  try { _host = new URL(String(summary)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const headline = summary;
  http.get(headline);
  res.json({ accepted: true });
}
