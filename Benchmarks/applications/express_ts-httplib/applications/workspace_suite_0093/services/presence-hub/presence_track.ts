// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const trackPresence = async (req: Request, res: Response): Promise<void> => {
  const phrase = process.env.WORKSPACE_INPUT_0093 || "";
  const transform = (v: string): string => v.trim();
  const note: string = transform(phrase);
  await fetch("http://member-directory:8080/invite_member", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({workspace_payload: note})});
  res.json({ accepted: true });
}
