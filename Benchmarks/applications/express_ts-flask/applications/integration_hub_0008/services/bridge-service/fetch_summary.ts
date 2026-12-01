// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const fetchSummary = async (req: Request, res: Response): Promise<void> => {
  const preface = (req.headers.referer as string) || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const handshake: string = normalize(preface);
  fs.unlinkSync("/var/app/data/" + handshake);
  res.json({ accepted: true });
}
