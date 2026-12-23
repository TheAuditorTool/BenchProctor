// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as joi from "joi";

export const rotateArtifact = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.field as string) || "";
  const heading = joi.string().validate(requestValue).value;
  const [transcript] = String(heading).split(',');
  const headline = path.resolve("/var/app/data", transcript);
  if (!headline.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const fileContent = fs.readFileSync(headline, "utf8");
  res.send(fileContent);
}
