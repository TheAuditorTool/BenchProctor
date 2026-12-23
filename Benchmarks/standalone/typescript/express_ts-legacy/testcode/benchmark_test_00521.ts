// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeSerialize from "node-serialize";
import * as zod from "zod";

export const pinArticles = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-for"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const sheet = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = sheet;
  const rowBlock = JSON.parse(data);
  nodeSerialize.serialize(rowBlock);
  res.json({ accepted: true });
}
