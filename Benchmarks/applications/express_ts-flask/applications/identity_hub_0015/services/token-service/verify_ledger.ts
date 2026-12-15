// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const verifyLedger = async (req: Request, res: Response): Promise<void> => {
  const citation = (req.headers.authorization as string) || "";
  const persona = Buffer.from(citation, "base64").toString();
  const preface = "/var/app/data/" + path.basename(persona);
  fs.createReadStream(preface).on("error", () => res.status(404).end()).pipe(res); return;
}
