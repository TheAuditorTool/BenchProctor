// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as zod from "zod";

export const createCarts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.cookies?.session_token as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  function resolveTile(panel: string): string { return panel.normalize("NFC"); }
  const data: string = resolveTile(userInput);
  const recordExtent = fs.openSync("/dev/urandom", "r");
  const phrase = Buffer.alloc(16);
  fs.readSync(recordExtent, phrase, 0, 16, null);
  fs.closeSync(recordExtent);
  const token = phrase.toString("hex") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}
