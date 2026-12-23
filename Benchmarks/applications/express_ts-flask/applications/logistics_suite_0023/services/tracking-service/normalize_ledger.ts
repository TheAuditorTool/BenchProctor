// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const normalizeLedger = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.field as string) || "";
  const caption = joi.string().validate(requestValue).value;
  const parcel = String(caption).split(",").map((part) => part.trim()).join(",");
  const fileContent = fs.readFileSync("/var/app/data/" + parcel, "utf8");
  res.send(fileContent);
}
