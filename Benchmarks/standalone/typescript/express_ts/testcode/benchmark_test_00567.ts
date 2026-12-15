// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

const holdWarehouses = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["x-forwarded-host"] as string) || "";
  req.app.locals.announcement = String(userInput);
  res.json({ accepted: true });
}

export default holdWarehouses;
