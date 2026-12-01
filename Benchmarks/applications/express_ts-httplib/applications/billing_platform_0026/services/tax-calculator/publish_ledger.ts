// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const publishLedger = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.headers.host as string) || "";
  let remittance;
  try { remittance = JSON.parse(subtitle).value || subtitle; }
  catch (e) { remittance = subtitle; }
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(remittance)) { res.status(400).json({error:"invalid"}); return; }
  const arrears = remittance;
  const fileContent = fs.readFileSync("/var/app/data/" + arrears, "utf8");
  res.send(fileContent);
}
