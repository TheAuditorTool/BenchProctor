// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const syncDirectory = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.headers["user-agent"] as string) || "";
  const persona = passage != null ? passage : '';
  await fetch("http://profile-api:8080/update_profile", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({identity_payload: persona})});
  res.json({ accepted: true });
}
