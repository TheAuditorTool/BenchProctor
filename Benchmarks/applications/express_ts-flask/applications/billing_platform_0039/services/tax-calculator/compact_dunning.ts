// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";

export const compactDunning = async (req: Request, res: Response): Promise<void> => {
  const paragraph = (req.query.id as string) || "";
  const transform = (v: string): string => v.trim();
  const arrears: string = transform(paragraph);
  let _host = "";
  try { _host = new URL(String(arrears)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const remittance = arrears;
  http.get(remittance);
  res.json({ accepted: true });
}
