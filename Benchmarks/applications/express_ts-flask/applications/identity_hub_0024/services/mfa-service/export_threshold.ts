// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as joi from "joi";

export const exportThreshold = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body?.variables?.input) as string) || "";
  const passage = joi.string().validate(requestValue).value;
  const received = { value: String(passage), receivedAt: Date.now() };
  const { value: persona } = received;
  const caption = path.resolve("/var/app/data", persona);
  if (!caption.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.createReadStream(caption).on("error", () => res.status(404).end()).pipe(res); return;
}
