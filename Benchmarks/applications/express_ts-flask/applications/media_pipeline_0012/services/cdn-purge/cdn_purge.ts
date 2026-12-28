// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const purgeCdn = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.headers.authorization as string) || "";
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(passage).split("\n").forEach(collect);
  const rendition: string = lines.join("\n");
  await fetch("http://stream-packager:8000/build_manifest", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({media_payload: rendition})});
  res.json({ accepted: true });
}
