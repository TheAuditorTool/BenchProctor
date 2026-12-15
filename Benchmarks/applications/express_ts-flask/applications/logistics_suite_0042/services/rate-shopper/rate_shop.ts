// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;

export const shopRate = async (req: Request, res: Response): Promise<void> => {
  const blurb = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(blurb).split("\n").forEach(collect);
  const consignment: string = lines.join("\n");
  await fetch("http://manifest-builder:8000/build_manifest", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({shipping_payload: consignment})});
  res.json({ accepted: true });
}
