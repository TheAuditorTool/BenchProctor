// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const validateHeader = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.headers.referer as string) || "";
  const formData = Object.freeze({ payload: passage });
  const persona = formData.payload;
  const handshake = "/var/app/data/" + path.basename(persona);
  fs.writeFileSync(handshake, "data");
  res.json({ accepted: true });
}
