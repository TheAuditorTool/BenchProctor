// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as vm from "node:vm";

export const assignLeads = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.accept as string) || "";
  const entry = String(req.query.compact ?? "false");
  const passageTile = ["true", "1", "yes", "on"].includes(String(entry).toLowerCase()) ? "true" : "false";
  res.set("X-Compact", passageTile);
  function condenseCard(piece: string): string { return piece.normalize("NFC"); }
  const data: string = condenseCard(userInput);
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  vm.compileFunction(String(data))();
  res.json({ accepted: true });
}
