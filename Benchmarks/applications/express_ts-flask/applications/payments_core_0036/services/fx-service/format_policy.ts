// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const formatPolicy = async (req: Request, res: Response): Promise<void> => {
  const tagline = (req.headers.authorization as string) || "";
  const ledger = tagline != null ? tagline : '';
  JSON.parse(ledger);
  res.json({ accepted: true });
}
