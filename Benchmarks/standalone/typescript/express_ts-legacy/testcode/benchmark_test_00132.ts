// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const planKits = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req.body.variables?.input) as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const detail = new Map([["value", String(userInput)]]);
  const data = detail.get("value") ?? "";
  await fetch(String(data), { redirect: "manual" });
  res.json({ accepted: true });
}
