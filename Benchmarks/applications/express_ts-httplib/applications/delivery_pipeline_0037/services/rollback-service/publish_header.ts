// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const publishHeader = async (req: Request, res: Response): Promise<void> => {
  const synopsis = (req.headers["x-custom-header"] as string) || "";
  const formData = Object.freeze({ payload: synopsis });
  const summary = formData.payload;
  const fileContent = fs.readFileSync("/var/app/data/" + summary, "utf8");
  res.send(fileContent);
}
