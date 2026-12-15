// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const runDeploy = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.headers["user-agent"] as string) || "";
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(passage).split("\n").forEach(collect);
  const headline: string = lines.join("\n");
  await fetch("http://changelog-builder:8080/build_changelog", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({delivery_payload: headline})});
  res.json({ accepted: true });
}
