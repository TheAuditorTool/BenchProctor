// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as joi from "joi";

export const exportCarrier = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body.variables?.input) as string) || "";
  const phrase = joi.string().validate(requestValue).value;
  const parcel = String(phrase).replace(/\u0000/g, "");
  const resolved = path.resolve("/var/app/data", parcel);
  if (!resolved.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const consignment = resolved;
  fs.createReadStream(consignment).on("error", () => res.status(404).end()).pipe(res); return;
}
