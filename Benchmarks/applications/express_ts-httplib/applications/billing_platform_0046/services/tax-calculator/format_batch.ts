// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const formatBatch = async (req: Request, res: Response): Promise<void> => {
  const remark = (req.body.field as string) || "";
  const parts: string[] = [];
  for (const token of String(remark).split(',')) { parts.push(token); }
  const remittance: string = parts.join(',');
  res.send("<div>" + remittance + "</div>");
}
