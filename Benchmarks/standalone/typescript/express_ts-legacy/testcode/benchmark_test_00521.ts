// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

const submitReservations = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.query.id as string) || "";
  const [data] = String(userInput).split(',');
  const cell = String(data);
  const row = [cell, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
  res.json({ accepted: true });
}

export default submitReservations;
