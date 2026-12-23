// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as vm from "node:vm";

export const confirmFacilities = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const strip = String(req.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(strip))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Sort", strip);
  const stripRow: string[] = [];
  stripRow.push(String(userInput));
  const data = stripRow.join("");
  const text = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  vm.runInThisContext(String(text));
  res.json({ accepted: true });
}
