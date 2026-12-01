// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const mergeBatch = async (req: Request, res: Response): Promise<void> => {
  const phrase = (req.body.field as string) || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const handshake: string = normalize(phrase);
  fs.unlinkSync("/var/app/data/" + handshake);
  res.json({ accepted: true });
}
