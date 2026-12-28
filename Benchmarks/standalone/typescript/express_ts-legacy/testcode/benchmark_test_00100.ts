// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as zod from "zod";

export const publishArticles = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.item?.value as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const paragraph = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = paragraph.value;
  fs.unlinkSync("/var/app/data/" + data);
  res.json({ accepted: true });
}
