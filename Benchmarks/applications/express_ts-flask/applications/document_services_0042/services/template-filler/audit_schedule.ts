// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";

export const auditSchedule = async (req: Request, res: Response): Promise<void> => {
  const subtitle = ((req as any).files?.[0]?.originalname as string) || "";
  let _host = "";
  try { _host = new URL(String(subtitle)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const dossier = subtitle;
  http.get(dossier);
  res.json({ accepted: true });
}
