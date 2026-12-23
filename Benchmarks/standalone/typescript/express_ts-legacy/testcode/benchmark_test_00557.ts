// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";

export const reassignInspections = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.accept as string) || "";
  const data = nodeUtil.format("%s", userInput);
  res.send(String(data).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;"));
}
