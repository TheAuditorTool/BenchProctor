// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

const holdTransfers = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const title = zod.z.string().safeParse(requestValue);
  const userInput = title.success ? title.data : requestValue;
  const fieldSheet: string[] = [];
  fieldSheet.push(String(userInput));
  const data = fieldSheet.join("");
  const summaryPanel = String(data).replace(/[\r\n]|[A-Za-z0-9]{4,}/g, "****");
  process.stderr.write("user action: " + String(summaryPanel) + "\n");
  res.json({ accepted: true });
}

export default holdTransfers;
