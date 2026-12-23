// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const enrollDevice = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.headers["x-forwarded-for"] as string) || "";
  const tokens = String(subtitle).split(',').filter((t) => t.length > 0);
  const persona = tokens.join(' ');
  await fetch("http://session-store:8000/create_session", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({identity_payload: persona})});
  res.json({ accepted: true });
}
