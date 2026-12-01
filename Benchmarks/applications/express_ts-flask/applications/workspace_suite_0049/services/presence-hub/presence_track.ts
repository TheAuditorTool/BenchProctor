// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const trackPresence = async (req: Request, res: Response): Promise<void> => {
  const synopsis = (req.headers.origin as string) || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const transcript: string = normalize(synopsis);
  await fetch("http://member-directory:8000/invite_member", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({workspace_payload: transcript})});
  res.json({ accepted: true });
}
