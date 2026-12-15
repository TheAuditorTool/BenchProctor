// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

export const verifyShipment = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const transcript = joi.string().validate(requestValue).value;
  const transform = (v: string): string => v.trim();
  const parcel: string = transform(transcript);
  fs.writeFileSync("/var/uploads/" + parcel, "data");
  res.json({ accepted: true });
}
