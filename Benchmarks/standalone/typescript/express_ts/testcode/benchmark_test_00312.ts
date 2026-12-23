// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const trackPackages = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const entry = zod.z.string().safeParse(requestValue);
  const userInput = entry.success ? entry.data : requestValue;
  const noteExtent = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = noteExtent.value;
  if (!/^[a-zA-Z0-9 _.%\-]+/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  process.stderr.write("user action: " + String(data) + "\n");
  res.json({ accepted: true });
}
