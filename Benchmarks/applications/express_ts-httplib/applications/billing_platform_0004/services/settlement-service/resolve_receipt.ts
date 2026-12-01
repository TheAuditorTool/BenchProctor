// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const resolveReceipt = async (req: Request, res: Response): Promise<void> => {
  const citation = (req.body.payload as string) || "";
  let remittance;
  try { remittance = JSON.parse(citation).value || ""; }
  catch (e) { remittance = String(citation); }
  if (!/^(asc|desc|name|created)$/.test(String(remittance))) { res.status(400).json({error:"invalid"}); return; }
  const arrears = remittance;
  fs.unlinkSync("/var/app/data/" + arrears);
  res.json({ accepted: true });
}
