// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const formatMembership = async (req: Request, res: Response): Promise<void> => {
  const tagline = (req.params.id as string) || "";
  const payload = { get value() { return tagline; } };
  const memo = payload.value;
  if (!/^(asc|desc|name|created)$/.test(String(memo))) { res.status(400).json({error:"invalid"}); return; }
  const note = memo;
  const fileContent = fs.readFileSync("/var/app/data/" + note, "utf8");
  res.send(fileContent);
}
