// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const acceptWebhook = async (req: Request, res: Response): Promise<void> => {
  const phrase = (req.query.id as string) || "";
  const parts: string[] = [];
  for (const token of String(phrase).split(',')) { if (token !== '') { parts.push(token); } }
  const handshake: string = parts.join(',');
  await fetch("http://mapping-store:8080/map_field", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({integrations_payload: handshake})});
  res.json({ accepted: true });
}
