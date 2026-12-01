// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";

export const rotateThreshold = async (req: Request, res: Response): Promise<void> => {
  const citation = (req.cookies?.session_token as string) || "";
  const snippet = String(citation).split(/[ \t]+/).join(" ");
  http.get(snippet);
  res.json({ accepted: true });
}
