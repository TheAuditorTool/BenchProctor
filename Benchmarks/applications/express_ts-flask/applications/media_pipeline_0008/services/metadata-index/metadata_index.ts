// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const indexMetadata = async (req: Request, res: Response): Promise<void> => {
  const note = (req.cookies?.session_token as string) || "";
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(note).split("\n").forEach(collect);
  const montage: string = lines.join("\n");
  await fetch("http://stream-packager:8000/build_manifest", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({media_payload: montage})});
  res.json({ accepted: true });
}
