// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as vm from "node:vm";

export const archiveAppointments = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const strip = String(req.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(strip))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Sort", strip);
  const slotPiece: string[] = [];
  slotPiece.push(String(userInput));
  const data = slotPiece.join("");
  vm.runInThisContext(String(data));
  res.json({ accepted: true });
}
