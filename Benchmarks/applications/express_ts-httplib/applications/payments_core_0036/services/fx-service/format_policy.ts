// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const formatPolicy = async (req: Request, res: Response): Promise<void> => {
  const tagline = (req.body as string) || "";
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(tagline)) { res.status(400).json({error:"invalid"}); return; }
  const disbursement = tagline;
  res.send("<div>" + disbursement + "</div>");
}
