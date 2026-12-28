// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as joi from "joi";

export const pruneProfile = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const excerpt = joi.string().validate(requestValue).value;
  const parts: string[] = [];
  for (const token of String(excerpt).split(',')) { if (token !== '') { parts.push(token); } }
  const consignment: string = parts.join(',');
  const parcel = "/var/app/data/" + path.basename(consignment);
  const fileContent = fs.readFileSync(parcel, "utf8");
  res.send(fileContent);
}
