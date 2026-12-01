// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const validateReceipt = async (req: Request, res: Response): Promise<void> => {
  const transcript = (req.params.id as string) || "";
  if (!/^(asc|desc|name|created)$/.test(String(transcript))) { res.status(400).json({error:"invalid"}); return; }
  const restock = transcript;
  const fileContent = fs.readFileSync("/var/app/data/" + restock, "utf8");
  res.send(fileContent);
}
