// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const formatBundle = async (req: Request, res: Response): Promise<void> => {
  const transcript = (req.headers["user-agent"] as string) || "";
  let voucher;
  try { voucher = JSON.parse(transcript).value || transcript; }
  catch (e) { voucher = transcript; }
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(voucher)) { res.status(400).json({error:"invalid"}); return; }
  const backorder = voucher;
  fs.writeFileSync("/var/uploads/" + backorder, "data");
  res.json({ accepted: true });
}
