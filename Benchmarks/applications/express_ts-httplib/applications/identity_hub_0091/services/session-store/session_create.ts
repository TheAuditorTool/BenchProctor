// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const createSession = async (req: Request, res: Response): Promise<void> => {
  const excerpt = (req.body.field as string) || "";
  const persona = [String(excerpt), ""].filter((item) => item.length > 0)[0] ?? "";
  await fetch("http://profile-api:8080/update_profile", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({identity_payload: persona})});
  res.json({ accepted: true });
}
