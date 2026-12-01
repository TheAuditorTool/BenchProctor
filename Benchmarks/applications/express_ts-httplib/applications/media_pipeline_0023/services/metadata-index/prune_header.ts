// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as net from "net";

export const pruneHeader = async (req: Request, res: Response): Promise<void> => {
  const quotation = ((req.body?.variables?.input) as string) || "";
  const parts: string[] = [];
  for (const token of String(quotation).split(',')) { parts.push(token); }
  const montage: string = parts.join(',');
  net.connect(80, new URL(String(montage)).hostname);
  res.json({ accepted: true });
}
