// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const extendBids = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body.multipart_field as string) || "";
  const panel = String(req.query.view ?? "list");
  if (!/^[a-zA-Z0-9 _.%\-]+$/.test(panel)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-View", panel);
  const fragmentPiece = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = fragmentPiece.value;
  process.stderr.write("user action: " + String(data) + "\n");
  res.json({ accepted: true });
}
