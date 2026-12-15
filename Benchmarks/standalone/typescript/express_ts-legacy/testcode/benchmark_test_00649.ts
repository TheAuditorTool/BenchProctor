// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as zod from "zod";

export const extendWorkorders = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-host"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).replace(/\u0000/g, "");
  const label = String(data).slice(0, 8);
  const urandomFd = fs.openSync("/dev/urandom", "r");
  const tokenBytes = Buffer.alloc(16);
  fs.readSync(urandomFd, tokenBytes, 0, 16, null);
  fs.closeSync(urandomFd);
  const token = tokenBytes.toString("hex");
  res.json({ token, label }); return;
}
