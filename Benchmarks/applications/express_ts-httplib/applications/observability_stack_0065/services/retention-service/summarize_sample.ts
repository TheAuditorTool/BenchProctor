// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as joi from "joi";

export const summarizeSample = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.field as string) || "";
  const heading = joi.string().validate(requestValue).value;
  function normalize(value: string): string { return value.normalize("NFC"); }
  const gauge: string = normalize(heading);
  const cohort = "/var/app/data/" + path.basename(gauge);
  fs.createReadStream(cohort).on("error", () => res.status(404).end()).pipe(res); return;
}
