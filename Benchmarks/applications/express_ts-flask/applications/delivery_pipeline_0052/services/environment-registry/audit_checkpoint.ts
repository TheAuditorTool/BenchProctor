// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const auditCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const synopsis = (req.cookies?.session_token as string) || "";
  const citation = String(synopsis).replace(/\u0000/g, "");
  JSON.parse(citation);
  res.json({ accepted: true });
}
