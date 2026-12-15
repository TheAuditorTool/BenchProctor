// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;

export const buildManifest = async (req: Request, res: Response): Promise<void> => {
  const heading = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(heading).split("\n").forEach(collect);
  const parcel: string = lines.join("\n");
  await fetch("http://customs-service:8000/declare_customs", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({shipping_payload: parcel})});
  res.json({ accepted: true });
}
