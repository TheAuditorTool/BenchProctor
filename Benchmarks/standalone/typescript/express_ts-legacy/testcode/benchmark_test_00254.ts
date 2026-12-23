// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeSerialize from "node-serialize";
import * as zod from "zod";

export const confirmEvents = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-for"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const tile = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = tile;
  nodeSerialize.unserialize(data);
  res.json({ accepted: true });
}
