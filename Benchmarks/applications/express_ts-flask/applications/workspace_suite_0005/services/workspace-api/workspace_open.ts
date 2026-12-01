// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const openWorkspace = async (req: Request, res: Response): Promise<void> => {
  const citation = (req.body as string) || "";
  const capture = (v: string) => (): string => v.trim();
  const readInput = capture(citation);
  const snippet: string = readInput();
  await fetch("http://member-directory:8000/invite_member", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({workspace_payload: snippet})});
  res.json({ accepted: true });
}
