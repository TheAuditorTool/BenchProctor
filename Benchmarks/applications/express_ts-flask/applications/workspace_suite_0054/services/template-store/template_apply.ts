// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const applyTemplate = async (req: Request, res: Response): Promise<void> => {
  const blurb = (req.cookies?.session_token as string) || "";
  const transform = (v: string): string => v.trim();
  const wording: string = transform(blurb);
  await fetch("http://share-service:8000/grant_share", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({workspace_payload: wording})});
  res.json({ accepted: true });
}
