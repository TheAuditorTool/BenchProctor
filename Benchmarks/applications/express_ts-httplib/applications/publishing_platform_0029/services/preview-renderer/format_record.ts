// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const formatRecord = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.field as string) || "";
  const tagline = joi.string().validate(requestValue).value;
  const chunks: string[] = [];
  chunks.push(String(tagline));
  const byline = chunks.join("");
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + byline);
  res.json({ accepted: true });
}
