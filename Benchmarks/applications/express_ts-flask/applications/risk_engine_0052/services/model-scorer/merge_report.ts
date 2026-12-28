// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const mergeReport = async (req: Request, res: Response): Promise<void> => {
  const memo = (req.headers.authorization as string) || "";
  const payload = { raw: memo, get value() { return String(this.raw).normalize("NFC"); } };
  const verdict = payload.value;
  const fileContent = fs.readFileSync("/var/app/data/" + verdict, "utf8");
  res.send(fileContent);
}
