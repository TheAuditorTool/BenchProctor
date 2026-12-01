// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";

export const validateIndex = async (req: Request, res: Response): Promise<void> => {
  const summary = (req.body?.multipart_field as string) || "";
  const formData = Object.freeze({ payload: summary });
  const voucher = formData.payload;
  let _host = "";
  try { _host = new URL(String(voucher)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const backorder = voucher;
  http.get(backorder);
  res.json({ accepted: true });
}
