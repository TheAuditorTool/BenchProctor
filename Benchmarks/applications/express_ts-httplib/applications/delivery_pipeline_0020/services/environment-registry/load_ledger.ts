// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as joi from "joi";

export const loadLedger = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.field as string) || "";
  const summary = joi.string().validate(requestValue).value;
  function normalize(value: string): string { return value.normalize("NFC"); }
  const notice: string = normalize(summary);
  const wording = "/var/app/data/" + path.basename(notice);
  fs.createReadStream(wording).on("error", () => res.status(404).end()).pipe(res); return;
}
