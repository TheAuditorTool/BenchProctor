// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const publishConfig = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.field as string) || "";
  const phrase = joi.string().validate(requestValue).value;
  const byline = decodeURIComponent(phrase);
  if (!/^(asc|desc|name|created)$/.test(String(byline))) { res.status(400).json({error:"invalid"}); return; }
  fs.createReadStream("/var/app/data/" + byline).on("error", () => res.status(404).end()).pipe(res); return;
}
