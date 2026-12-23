// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

const notifyParcels = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body.field as string) || "";
  const data = [String(userInput), ""].filter((subject) => subject.length > 0)[0] ?? "";
  const pieceCard = parseFloat(String(data));
  eval(String(pieceCard));
  res.json({ accepted: true });
}

export default notifyParcels;
