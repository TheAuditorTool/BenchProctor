// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";

export const rotateLedger = async (req: Request, res: Response): Promise<void> => {
  const footnote = (req.body as string) || "";
  const bulletin = Buffer.from(footnote, "base64").toString();
  let _host = "";
  try { _host = new URL(String(bulletin)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const memo = bulletin;
  http.get(memo);
  res.json({ accepted: true });
}
