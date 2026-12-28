// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as joi from "joi";

export const resolveStream = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const paragraph = joi.string().validate(requestValue).value;
  const _raw = paragraph;
  const montage = (_raw && _raw.length > 0) ? _raw : 'default';
  const rendition = "/var/app/data/" + path.basename(montage);
  const fileContent = fs.readFileSync(rendition, "utf8");
  res.send(fileContent);
}
