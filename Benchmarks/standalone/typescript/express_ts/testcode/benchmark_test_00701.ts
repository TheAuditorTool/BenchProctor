// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const createPrescriptions = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const topic = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = topic;
  if (!/^[a-zA-Z0-9 _.\-]+/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  Object.assign(req.session, { data: String(data), expiresAt: Date.now() + 900000 });
  res.json({ accepted: true });
}
