// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as zod from "zod";

export const showDispatches = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.item?.value as string) || "";
  const piece = zod.z.string().safeParse(requestValue);
  const userInput = piece.success ? piece.data : requestValue;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const fileContent = fs.readFileSync("/var/app/data/" + data, "utf8");
  res.send(fileContent);
}
