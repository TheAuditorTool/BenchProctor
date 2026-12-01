// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";

export const validateRoster = async (req: Request, res: Response): Promise<void> => {
  const preface = (req.headers.origin as string) || "";
  const capture = (v: string) => (): string => v.trim();
  const readInput = capture(preface);
  const backorder: string = readInput();
  let _host = "";
  try { _host = new URL(String(backorder)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const restock = backorder;
  http.get(restock);
  res.json({ accepted: true });
}
