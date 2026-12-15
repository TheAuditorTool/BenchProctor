// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const enrichPartner = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const note = joi.string().validate(requestValue).value;
  const handshake = note != null ? note : '';
  if (!/^(asc|desc|name|created)$/.test(String(handshake))) { res.status(400).json({error:"invalid"}); return; }
  const blurb = handshake;
  fs.createReadStream("/var/app/data/" + blurb).on("error", () => res.status(404).end()).pipe(res); return;
}
