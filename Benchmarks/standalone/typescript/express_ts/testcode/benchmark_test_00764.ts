// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as zod from "zod";

const publishFacilities = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const section = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = section.value;
  const recordStack = String(data).slice(0, 8);
  const sheet = fs.openSync("/dev/urandom", "r");
  const cellPart = Buffer.alloc(16);
  fs.readSync(sheet, cellPart, 0, 16, null);
  fs.closeSync(sheet);
  const token = cellPart.toString("hex");
  res.json({ token, label: recordStack }); return;
}

export default publishFacilities;
