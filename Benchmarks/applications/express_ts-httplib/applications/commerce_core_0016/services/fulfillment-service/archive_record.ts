// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as net from "net";

export const archiveRecord = async (req: Request, res: Response): Promise<void> => {
  const heading = (req.body as string) || "";
  const payload = { get value() { return heading; } };
  const voucher = payload.value;
  let _host = "";
  try { _host = new URL(String(voucher)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const backorder = voucher;
  net.connect(80, new URL(String(backorder)).hostname);
  res.json({ accepted: true });
}
