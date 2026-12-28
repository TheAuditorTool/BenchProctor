// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as joi from "joi";

export const activatePlans = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.field as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const layoutParam = String(req.query.layout ?? "index.html");
  const row = "/var/app/data/" + path.basename(layoutParam);
  res.set("X-Layout", fs.existsSync(row) ? "custom" : "standard");
  const stripStack = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = stripStack.value;
  const checkedPath = "/var/app/data/" + path.basename(data);
  fs.writeFileSync(checkedPath, "data");
  res.json({ accepted: true });
}
