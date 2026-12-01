// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const pruneStock = async (req: Request, res: Response): Promise<void> => {
  const transcript = (req.params.id as string) || "";
  const backorder = transcript != null ? transcript : '';
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(backorder)) { res.status(400).json({error:"invalid"}); return; }
  const restock = backorder;
  fs.writeFileSync("/var/uploads/" + restock, "data");
  res.json({ accepted: true });
}
