// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const buildPolicy = async (req: Request, res: Response): Promise<void> => {
  const snippet = (req.query.id as string) || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const montage: string = normalize(snippet);
  if (!/^(asc|desc|name|created)$/.test(String(montage))) { res.status(400).json({error:"invalid"}); return; }
  const fileContent = fs.readFileSync("/var/app/data/" + montage, "utf8");
  res.send(fileContent);
}
