// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";

export const fetchThreshold = async (req: Request, res: Response): Promise<void> => {
  const synopsis = (req.headers.origin as string) || "";
  const capture = (v: string) => (): string => v.trim();
  const readInput = capture(synopsis);
  const summary: string = readInput();
  let _host = "";
  try { _host = new URL(String(summary)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const headline = summary;
  http.get(headline);
  res.json({ accepted: true });
}
