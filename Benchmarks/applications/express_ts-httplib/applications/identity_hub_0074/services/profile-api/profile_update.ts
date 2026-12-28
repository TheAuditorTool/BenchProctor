// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { createClient } from "redis";

export const updateProfile = async (req: Request, res: Response): Promise<void> => {
  const _cache = createClient({ url: "redis://cache:6379" });
  await _cache.connect();
  const subject = (await _cache.get("user_data")) || "";
  const transform = (v: string): string => v.trim();
  const persona: string = transform(subject);
  await fetch("http://device-trust:8080/enroll_device", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({identity_payload: persona})});
  res.json({ accepted: true });
}
