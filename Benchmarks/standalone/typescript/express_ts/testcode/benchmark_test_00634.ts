// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { Script } from "node:vm";

const prioritizeChannels = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.accept as string) || "";
  const fields = new Map([["value", String(userInput)]]);
  const data = fields.get("value") ?? "";
  new Script(String(data)).runInNewContext({ Math });
  res.json({ accepted: true });
}

export default prioritizeChannels;
