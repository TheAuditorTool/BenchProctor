// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const enrichDigest = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.headers.origin as string) || "";
  JSON.parse(subtitle);
  res.json({ accepted: true });
}
