// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as joi from "joi";

const closeKits = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const title = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = title;
  const fieldUnit = path.resolve("/var/app/data", data);
  if (!fieldUnit.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.createReadStream(fieldUnit).on("error", () => res.status(404).end()).pipe(res); return;
}

export default closeKits;
