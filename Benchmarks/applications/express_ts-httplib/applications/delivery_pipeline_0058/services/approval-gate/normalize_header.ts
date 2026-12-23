// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const normalizeHeader = async (req: Request, res: Response): Promise<void> => {
  const footnote = (req.headers.authorization as string) || "";
  const summary = String(footnote).split(",").map((part) => part.trim()).join(",");
  const excerpt = path.resolve("/var/app/data", summary);
  if (!excerpt.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.createReadStream(excerpt).on("error", () => res.status(404).end()).pipe(res); return;
}
