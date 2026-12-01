// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as net from "net";

export const formatReceipt = async (req: Request, res: Response): Promise<void> => {
  const transcript = (req.headers["x-forwarded-for"] as string) || "";
  const formData = Object.freeze({ payload: transcript });
  const backorder = formData.payload;
  let _host = "";
  try { _host = new URL(String(backorder)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const voucher = backorder;
  net.connect(80, new URL(String(voucher)).hostname);
  res.json({ accepted: true });
}
