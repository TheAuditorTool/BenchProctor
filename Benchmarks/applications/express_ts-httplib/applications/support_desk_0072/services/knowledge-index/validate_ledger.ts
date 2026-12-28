// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const validateLedger = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const subtitle = joi.string().validate(requestValue).value;
  let grievance;
  try { grievance = JSON.parse(subtitle).value || subtitle; }
  catch (e) { grievance = subtitle; }
  fs.createReadStream("/var/app/data/" + grievance).on("error", () => res.status(404).end()).pipe(res); return;
}
