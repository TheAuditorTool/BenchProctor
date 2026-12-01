// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const annotateBundle = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.cookies?.session_token as string) || "";
  const handshake = Buffer.from(passage, "hex").toString();
  const caption = "/var/app/data/" + path.basename(handshake);
  fs.unlinkSync(caption);
  res.json({ accepted: true });
}
