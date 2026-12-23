// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const postComment = async (req: Request, res: Response): Promise<void> => {
  const excerpt = (req.headers["user-agent"] as string) || "";
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(excerpt).split("\n").forEach(collect);
  const caption: string = lines.join("\n");
  await fetch("http://template-store:8080/apply_template", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({workspace_payload: caption})});
  res.json({ accepted: true });
}
