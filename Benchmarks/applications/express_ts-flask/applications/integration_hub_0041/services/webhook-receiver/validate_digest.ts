// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const validateDigest = async (req: Request, res: Response): Promise<void> => {
  const synopsis = (req.headers.accept as string) || "";
  const handshake = String(synopsis).split(/[ \t]+/).join(" ");
  const note = "/var/app/data/" + path.basename(handshake);
  fs.renameSync("/var/app/uploads/incoming.part", note);
  res.json({ accepted: true });
}
