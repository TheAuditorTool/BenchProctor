// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const bridgeQueue = async (req: Request, res: Response): Promise<void> => {
  const subtitle = ((req as any).file?.originalname as string) || "";
  const parts: string[] = [];
  for (const token of String(subtitle).split(',')) { parts.push(token); }
  const handshake: string = parts.join(',');
  await fetch("http://partner-registry:8080/register_partner", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({integrations_payload: handshake})});
  res.json({ accepted: true });
}
