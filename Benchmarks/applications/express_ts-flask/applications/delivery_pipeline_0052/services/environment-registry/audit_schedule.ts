// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as net from "net";

export const auditSchedule = async (req: Request, res: Response): Promise<void> => {
  const synopsis = (req.cookies?.session_token as string) || "";
  const _raw = synopsis;
  const citation = (_raw && _raw.length > 0) ? _raw : 'default';
  let _host = "";
  try { _host = new URL(String(citation)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const preface = citation;
  net.connect(80, new URL(String(preface)).hostname);
  res.json({ accepted: true });
}
