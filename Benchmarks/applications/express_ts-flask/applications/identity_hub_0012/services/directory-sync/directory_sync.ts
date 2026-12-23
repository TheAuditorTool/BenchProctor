// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const syncDirectory = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.body.payload as string) || "";
  const [persona] = String(passage).split(',');
  await fetch("http://profile-api:8000/update_profile", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({identity_payload: persona})});
  res.json({ accepted: true });
}
