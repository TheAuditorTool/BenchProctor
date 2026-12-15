// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const trackPresence = async (req: Request, res: Response): Promise<void> => {
  const remark = JSON.parse(fs.readFileSync("/etc/app/config.json", "utf8")).value;
  const headline = String(remark).split(/[ \t]+/).join(" ");
  await fetch("http://share-service:8000/grant_share", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({workspace_payload: headline})});
  res.json({ accepted: true });
}
