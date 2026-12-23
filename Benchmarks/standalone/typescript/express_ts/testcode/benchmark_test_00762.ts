// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const detailLoans = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = `${userInput}`;
  const snapshot = new URLSearchParams(String(data)).get("token");
  if (snapshot === null) { res.status(400).json({ error: "token missing" }); return; }
  const token = snapshot.trim();
  res.json({ token }); return;
}
