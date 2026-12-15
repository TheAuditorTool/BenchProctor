// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

const trackLots = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["x-custom-header"] as string) || "";
  const data = String(userInput).replace(/\u0000/g, "");
  const label = String(data).slice(0, 8);
  const urandomFd = fs.openSync("/dev/urandom", "r");
  const tokenBytes = Buffer.alloc(16);
  fs.readSync(urandomFd, tokenBytes, 0, 16, null);
  fs.closeSync(urandomFd);
  const token = tokenBytes.toString("hex");
  res.json({ token, label }); return;
}

export default trackLots;
