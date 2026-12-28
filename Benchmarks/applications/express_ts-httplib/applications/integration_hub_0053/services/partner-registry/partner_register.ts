// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const registerPartner = async (req: Request, res: Response): Promise<void> => {
  const wording = (req.body.field as string) || "";
  const parts: string[] = [];
  for (const token of String(wording).split(',')) { if (token !== '') { parts.push(token); } }
  const handshake: string = parts.join(',');
  await fetch("http://connector-api:8080/invoke_connector", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({integrations_payload: handshake})});
  res.json({ accepted: true });
}
