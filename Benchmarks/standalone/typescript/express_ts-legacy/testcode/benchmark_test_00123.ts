// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import * as zod from "zod";

const holdRosters = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.host as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = nodeUtil.format("%s", userInput);
  const phrase = String(data).match(/@([A-Za-z0-9.-]+)$/);
  if (!phrase) { res.status(400).json({ error: "not an email address" }); return; }
  const fragmentRow = phrase[1];
  res.json({ domain: fragmentRow }); return;
}

export default holdRosters;
