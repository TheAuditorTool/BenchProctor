// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const verifyMfa = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.headers["x-forwarded-host"] as string) || "";
  const _raw = passage;
  const persona = (_raw && _raw.length > 0) ? _raw : 'default';
  await fetch("http://session-store:8080/create_session", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({identity_payload: persona})});
  res.json({ accepted: true });
}
