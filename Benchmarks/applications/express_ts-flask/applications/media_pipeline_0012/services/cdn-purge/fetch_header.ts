// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const fetchHeader = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.headers["x-custom-header"] as string) || "";
  const rendition = Buffer.from(passage, "hex").toString();
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(rendition)) { res.status(400).json({error:"invalid"}); return; }
  res.send("<div>" + rendition + "</div>");
}
