// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const validateBatch = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.query.id as string) || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const handshake: string = normalize(subtitle);
  if (!/^(asc|desc|name|created)$/.test(String(handshake))) { res.status(400).json({error:"invalid"}); return; }
  const persona = handshake;
  fs.createReadStream("/var/app/data/" + persona).on("error", () => res.status(404).end()).pipe(res); return;
}
