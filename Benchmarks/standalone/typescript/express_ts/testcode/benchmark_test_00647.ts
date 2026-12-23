// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const unlockGuests = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.authorization as string) || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const checkedPath = "/var/app/data/" + path.basename(data);
  fs.createReadStream(checkedPath).on("error", () => res.status(404).end()).pipe(res); return;
}
