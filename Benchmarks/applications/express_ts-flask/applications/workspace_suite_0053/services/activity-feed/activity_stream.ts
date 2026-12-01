// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const streamActivity = async (req: Request, res: Response): Promise<void> => {
  const tagline = (req.query.id as string) || "";
  const capture = (v: string) => (): string => v.trim();
  const readInput = capture(tagline);
  const memo: string = readInput();
  await fetch("http://template-store:8000/apply_template", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({workspace_payload: memo})});
  res.json({ accepted: true });
}
