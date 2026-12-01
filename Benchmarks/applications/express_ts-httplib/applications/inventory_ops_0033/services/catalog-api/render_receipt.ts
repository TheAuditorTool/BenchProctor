// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const renderReceipt = async (req: Request, res: Response): Promise<void> => {
  const citation = (req.headers["x-forwarded-for"] as string) || "";
  const transform = (v: string): string => v.trim();
  const backorder: string = transform(citation);
  if (!/^(asc|desc|name|created)$/.test(String(backorder))) { res.status(400).json({error:"invalid"}); return; }
  const restock = backorder;
  const fileContent = fs.readFileSync("/var/app/data/" + restock, "utf8");
  res.send(fileContent);
}
