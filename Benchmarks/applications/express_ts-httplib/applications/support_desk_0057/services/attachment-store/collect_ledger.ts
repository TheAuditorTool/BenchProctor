// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const collectLedger = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const note = joi.string().validate(requestValue).value;
  const grievance = note != null ? note : '';
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(grievance)) { res.status(400).json({error:"invalid"}); return; }
  fs.createReadStream("/var/app/data/" + grievance).on("error", () => res.status(404).end()).pipe(res); return;
}
