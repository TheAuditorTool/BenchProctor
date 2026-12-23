// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const rotateArtifact = async (req: Request, res: Response): Promise<void> => {
  const heading = (req.headers.accept as string) || "";
  const transcript = String(heading).split(",").map((part) => part.trim()).join(",");
  const headline = path.resolve("/var/app/data", transcript);
  if (!headline.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const fileContent = fs.readFileSync(headline, "utf8");
  res.send(fileContent);
}
