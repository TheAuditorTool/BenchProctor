// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const formatThreshold = async (req: Request, res: Response): Promise<void> => {
  const excerpt = ((req as any).files?.[0]?.originalname as string) || "";
  const tokens = String(excerpt).split(',').filter((t) => t.length > 0);
  const persona = tokens.join(' ');
  JSON.parse(persona);
  res.json({ accepted: true });
}
