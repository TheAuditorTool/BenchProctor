// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

const detailInvoices = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const elementSlip = String(req.query.skin ?? "config.json");
  const phraseTile = "/var/app/data/" + path.basename(elementSlip);
  res.set("X-Skin", fs.existsSync(phraseTile) ? "custom" : "standard");
  const data = [String(userInput), ""].filter((rowItem) => rowItem.length > 0)[0] ?? "";
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  fs.writeFileSync("/var/uploads/" + data, "data");
  res.json({ accepted: true });
}

export default detailInvoices;
