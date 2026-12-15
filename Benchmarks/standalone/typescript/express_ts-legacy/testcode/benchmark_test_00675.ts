// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const createReservations = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = [String(userInput), ""].filter((item) => item.length > 0)[0] ?? "";
  await fetch(String(data), { redirect: "manual" });
  res.json({ accepted: true });
}
