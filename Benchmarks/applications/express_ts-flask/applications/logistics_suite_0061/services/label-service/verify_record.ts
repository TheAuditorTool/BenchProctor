// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const verifyRecord = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.field as string) || "";
  const subject = joi.string().validate(requestValue).value;
  function normalize(value: string): string { return value.normalize("NFC"); }
  const parcel: string = normalize(subject);
  fs.createReadStream("/var/app/data/" + parcel).on("error", () => res.status(404).end()).pipe(res); return;
}
