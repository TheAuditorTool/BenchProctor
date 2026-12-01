// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const openWorkspace = async (req: Request, res: Response): Promise<void> => {
  const citation = (req.headers["x-custom-header"] as string) || "";
  const transform = (v: string): string => v.trim();
  const snippet: string = transform(citation);
  await fetch("http://member-directory:8080/invite_member", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({workspace_payload: snippet})});
  res.json({ accepted: true });
}
