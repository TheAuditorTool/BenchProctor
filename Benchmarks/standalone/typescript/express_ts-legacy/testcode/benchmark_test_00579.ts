// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

const settleInspections = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const memo = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = memo.value;
  const cell = String(data);
  res.set("Content-Type", "text/csv").set("Content-Disposition", 'attachment; filename="contacts.csv"').send("name,status\r\n" + cell + ",active\r\n"); return;
}

export default settleInspections;
