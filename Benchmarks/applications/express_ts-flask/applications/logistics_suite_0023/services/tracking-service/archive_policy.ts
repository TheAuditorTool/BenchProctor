// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const archivePolicy = async (req: Request, res: Response): Promise<void> => {
  const caption = (req.body as string) || "";
  const parts: string[] = [];
  for (const token of String(caption).split(',')) { if (token !== '') { parts.push(token); } }
  const parcel: string = parts.join(',');
  const consignment = path.resolve("/var/app/data", parcel);
  if (!consignment.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.createReadStream(consignment).on("error", () => res.status(404).end()).pipe(res); return;
}
