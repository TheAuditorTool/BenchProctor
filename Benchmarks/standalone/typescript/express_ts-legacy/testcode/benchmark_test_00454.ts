// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

const reviewPickups = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.query.id as string) || "";
  const data = decodeURIComponent(userInput);
  res.set("Refresh", "0; url=" + String(data)).end(); return;
}

export default reviewPickups;
