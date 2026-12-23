// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const buildChangelog = async (req: Request, res: Response): Promise<void> => {
  const caption = (req.query.id as string) || "";
  const headline = String(caption).split(/[ \t]+/).join(" ");
  await fetch("http://approval-gate:8000/request_approval", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({delivery_payload: headline})});
  res.json({ accepted: true });
}
