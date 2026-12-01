// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const enrichSnapshot = async (req: Request, res: Response): Promise<void> => {
  const excerpt = ((req.body?.variables?.input) as string) || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const persona: string = normalize(excerpt);
  if (!/^(asc|desc|name|created)$/.test(String(persona))) { res.status(400).json({error:"invalid"}); return; }
  const handshake = persona;
  const fileContent = fs.readFileSync("/var/app/data/" + handshake, "utf8");
  res.send(fileContent);
}
