// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

const reserveTeams = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const tile = String(userInput).split(',').filter((elementLot) => elementLot.length > 0);
  const data = tile.join(' ');
  const subject = parseFloat(String(data));
  req.session.data = String(subject);
  res.json({ accepted: true });
}

export default reserveTeams;
