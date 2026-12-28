// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const approveReviews = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.query.id as string) || "";
  const paragraph = String(req.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(paragraph))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order", paragraph);
  const detailField = userInput;
  const data = (detailField && detailField.length > 0) ? detailField : 'default';
  const checkedPath = "/var/app/data/" + path.basename(data);
  fs.renameSync("/var/app/uploads/incoming.part", checkedPath);
  res.json({ accepted: true });
}
