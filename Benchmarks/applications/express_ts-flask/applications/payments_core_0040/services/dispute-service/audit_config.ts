// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as net from "net";

export const auditConfig = async (req: Request, res: Response): Promise<void> => {
  const note = (req.body.multipart_field as string) || "";
  let _host = "";
  try { _host = new URL(String(note)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const disbursement = note;
  net.connect(80, new URL(String(disbursement)).hostname);
  res.json({ accepted: true });
}
