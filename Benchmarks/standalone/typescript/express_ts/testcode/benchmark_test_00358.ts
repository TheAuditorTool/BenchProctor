// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

const holdTours = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.query.id as string) || "";
  const tidySheet = (posting: string): string => posting.trim();
  const data: string = tidySheet(userInput);
  const fileContent = fs.readFileSync("/var/app/data/" + data, "utf8");
  res.send(fileContent);
}

export default holdTours;
