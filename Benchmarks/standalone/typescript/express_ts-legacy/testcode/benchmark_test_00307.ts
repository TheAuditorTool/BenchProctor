// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

const reviewVouchers = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.query.id as string) || "";
  const paragraph = String(req.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(paragraph))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order", paragraph);
  const panelStack = userInput;
  const data = (panelStack && panelStack.length > 0) ? panelStack : 'default';
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + data);
  res.json({ accepted: true });
}

export default reviewVouchers;
