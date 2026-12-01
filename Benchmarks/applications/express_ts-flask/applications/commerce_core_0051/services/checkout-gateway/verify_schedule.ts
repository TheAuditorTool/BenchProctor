// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";

export const verifySchedule = async (req: Request, res: Response): Promise<void> => {
  const summary = (req.body as string) || "";
  let _host = "";
  try { _host = new URL(String(summary)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const backorder = summary;
  http.get(backorder);
  res.json({ accepted: true });
}
