// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const buildWindow = async (req: Request, res: Response): Promise<void> => {
  const quotation = (req.headers["x-forwarded-for"] as string) || "";
  const montage = `${quotation}`;
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(montage)) { res.status(400).json({error:"invalid"}); return; }
  const rendition = montage;
  res.send("<div>" + rendition + "</div>");
}
