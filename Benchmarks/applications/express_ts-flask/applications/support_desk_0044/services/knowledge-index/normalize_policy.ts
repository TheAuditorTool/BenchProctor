// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const normalizePolicy = async (req: Request, res: Response): Promise<void> => {
  const citation = ((req.body.variables?.input) as string) || "";
  JSON.parse(citation);
  res.json({ accepted: true });
}
