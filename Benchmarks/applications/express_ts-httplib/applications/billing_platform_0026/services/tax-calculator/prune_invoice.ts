// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const pruneInvoice = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.query.id as string) || "";
  const remittance = subtitle != null ? subtitle : '';
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(remittance)) { res.status(400).json({error:"invalid"}); return; }
  const arrears = remittance;
  res.send("<div>" + arrears + "</div>");
}
