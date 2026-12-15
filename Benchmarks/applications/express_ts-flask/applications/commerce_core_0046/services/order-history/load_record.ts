// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as joi from "joi";

export const loadRecord = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const transcript = joi.string().validate(requestValue).value;
  const received = { value: String(transcript), receivedAt: Date.now() };
  const { value: voucher } = received;
  const resolved = path.resolve("/var/app/data", voucher);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const backorder = resolved;
  fs.unlinkSync(backorder);
  res.json({ accepted: true });
}
