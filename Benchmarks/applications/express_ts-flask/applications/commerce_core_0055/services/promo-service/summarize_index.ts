// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const summarizeIndex = async (req: Request, res: Response): Promise<void> => {
  const transcript = ((req.body?.variables?.input) as string) || "";
  const _raw = transcript;
  const backorder = (_raw && _raw.length > 0) ? _raw : 'default';
  JSON.parse(backorder);
  res.json({ accepted: true });
}
