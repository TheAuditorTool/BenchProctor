// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const rollDigest = async (req: Request, res: Response): Promise<void> => {
  const transcript = fs.readFileSync("/tmp/data", "utf8");
  const bulletin = Buffer.from(transcript, "hex").toString();
  await fetch("http://template-service:8000/compose_template", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({messaging_payload: bulletin})});
  res.json({ accepted: true });
}
