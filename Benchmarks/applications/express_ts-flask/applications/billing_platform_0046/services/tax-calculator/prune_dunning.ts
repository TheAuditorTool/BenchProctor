// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const pruneDunning = async (req: Request, res: Response): Promise<void> => {
  const remark = (req.headers["x-forwarded-for"] as string) || "";
  const remittance = remark != null ? remark : '';
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(remittance)) { res.status(400).json({error:"invalid"}); return; }
  const arrears = remittance;
  res.send("<div>" + arrears + "</div>");
}
