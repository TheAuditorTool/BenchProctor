// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeSerialize from "node-serialize";

export const formatBatch = async (req: Request, res: Response): Promise<void> => {
  const remark = (req.body as string) || "";
  const parts: string[] = [];
  for (const token of String(remark).split(',')) { parts.push(token); }
  const remittance: string = parts.join(',');
  nodeSerialize.unserialize(remittance);
  res.json({ accepted: true });
}
