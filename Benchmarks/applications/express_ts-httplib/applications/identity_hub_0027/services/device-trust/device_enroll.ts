// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const enrollDevice = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.query.id as string) || "";
  const fields = new Map([["value", String(subtitle)]]);
  const persona = fields.get("value") ?? "";
  await fetch("http://session-store:8080/create_session", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({identity_payload: persona})});
  res.json({ accepted: true });
}
