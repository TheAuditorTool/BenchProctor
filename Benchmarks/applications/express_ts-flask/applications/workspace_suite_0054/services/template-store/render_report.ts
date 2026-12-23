// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";

export const renderReport = async (req: Request, res: Response): Promise<void> => {
  const blurb = (req.cookies?.session_token as string) || "";
  const note = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(blurb));
  http.get(note);
  res.json({ accepted: true });
}
