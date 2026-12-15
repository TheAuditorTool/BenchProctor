// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as joi from "joi";

export const publishProfile = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const blurb = joi.string().validate(requestValue).value;
  const transform = (v: string): string => v.trim();
  const handshake: string = transform(blurb);
  const persona = "/var/app/data/" + path.basename(handshake);
  fs.writeFileSync(persona, "data");
  res.json({ accepted: true });
}
