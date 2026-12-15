// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

const suspendRewards = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body.field as string) || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  req.session.data = String(data);
  res.json({ accepted: true });
}

export default suspendRewards;
