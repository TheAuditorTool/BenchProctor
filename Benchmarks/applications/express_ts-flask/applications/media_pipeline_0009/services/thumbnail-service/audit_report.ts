// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeSerialize from "node-serialize";

export const auditReport = async (req: Request, res: Response): Promise<void> => {
  const tagline = (req.cookies?.session_token as string) || "";
  const chunks: string[] = [];
  chunks.push(String(tagline));
  const rendition = chunks.join("");
  const _record = JSON.parse(rendition);
  nodeSerialize.serialize(_record);
  res.json({ accepted: true });
}
