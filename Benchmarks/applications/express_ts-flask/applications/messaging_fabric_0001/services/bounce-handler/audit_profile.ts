// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const auditProfile = async (req: Request, res: Response): Promise<void> => {
  const footnote = (req.headers.authorization as string) || "";
  const [bulletin] = String(footnote).split(',');
  JSON.parse(bulletin);
  res.json({ accepted: true });
}
