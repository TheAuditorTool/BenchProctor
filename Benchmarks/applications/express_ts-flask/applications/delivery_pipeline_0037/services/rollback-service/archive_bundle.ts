// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";

export const archiveBundle = async (req: Request, res: Response): Promise<void> => {
  const synopsis = (req.headers.origin as string) || "";
  const _raw = synopsis;
  const summary = (_raw && _raw.length > 0) ? _raw : 'default';
  let _host = "";
  try { _host = new URL(String(summary)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const headline = summary;
  http.get(headline);
  res.json({ accepted: true });
}
