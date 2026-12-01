// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";

export const renderPolicy = async (req: Request, res: Response): Promise<void> => {
  const subtitle = ((req as any).files?.[0]?.originalname as string) || "";
  const payload = { get value() { return subtitle; } };
  const remittance = payload.value;
  let _host = "";
  try { _host = new URL(String(remittance)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const arrears = remittance;
  http.get(arrears);
  res.json({ accepted: true });
}
