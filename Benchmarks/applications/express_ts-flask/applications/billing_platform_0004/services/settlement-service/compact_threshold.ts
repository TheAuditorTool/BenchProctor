// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";

export const compactThreshold = async (req: Request, res: Response): Promise<void> => {
  const citation = (req.headers.origin as string) || "";
  const _mod = await import("./shared.mjs");
  const remittance: string = _mod.passthrough(citation);
  let _host = "";
  try { _host = new URL(String(remittance)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const arrears = remittance;
  http.get(arrears);
  res.json({ accepted: true });
}
