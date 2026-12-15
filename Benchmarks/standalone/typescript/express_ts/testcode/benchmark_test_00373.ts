// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

const splitWarranties = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const received = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = received;
  const label = String(data).slice(0, 8);
  const urandomFd = fs.openSync("/dev/urandom", "r");
  const entropyBytes = Buffer.alloc(4);
  fs.readSync(urandomFd, entropyBytes, 0, 4, null);
  fs.closeSync(urandomFd);
  const code = 100000 + (entropyBytes.readUInt32BE(0) % 900000);
  res.json({ code, label }); return;
}

export default splitWarranties;
