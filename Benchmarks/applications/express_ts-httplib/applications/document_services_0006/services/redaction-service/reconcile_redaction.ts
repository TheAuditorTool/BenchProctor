// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const reconcileRedaction = async (req: Request, res: Response): Promise<void> => {
  const memo = (req.body.payload as string) || "";
  const formData = Object.freeze({ payload: memo });
  const addendum = formData.payload;
  if (!/^(asc|desc|name|created)$/.test(String(addendum))) { res.status(400).json({error:"invalid"}); return; }
  const dossier = addendum;
  const fileContent = fs.readFileSync("/var/app/data/" + dossier, "utf8");
  res.send(fileContent);
}
