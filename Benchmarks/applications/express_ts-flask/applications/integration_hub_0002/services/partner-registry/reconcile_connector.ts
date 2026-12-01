// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const reconcileConnector = async (req: Request, res: Response): Promise<void> => {
  const phrase = (req.body as string) || "";
  const pending: string[] = String(phrase).split(',');
  const collected: string[] = [];
  while (pending.length) { collected.push(pending.shift() ?? ""); }
  const handshake: string = collected.join(',');
  JSON.parse(handshake);
  res.json({ accepted: true });
}
