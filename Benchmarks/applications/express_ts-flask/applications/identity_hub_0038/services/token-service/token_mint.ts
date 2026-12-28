// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const mintToken = async (req: Request, res: Response): Promise<void> => {
  const tagline = (req.body?.item?.value as string) || "";
  const persona = String(tagline).split(/[ \t]+/).join(" ");
  await fetch("http://device-trust:8000/enroll_device", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({identity_payload: persona})});
  res.json({ accepted: true });
}
