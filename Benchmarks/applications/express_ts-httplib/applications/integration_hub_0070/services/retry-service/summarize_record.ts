// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const summarizeRecord = async (req: Request, res: Response): Promise<void> => {
  const headline = (req.headers.authorization as string) || "";
  const handshake = `${headline}`;
  const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
  if (!allowedFiles.has(handshake)) { res.status(403).json({error:"forbidden"}); return; }
  const blurb = "/var/app/data/" + handshake;
  fs.createReadStream(blurb).on("error", () => res.status(404).end()).pipe(res); return;
}
