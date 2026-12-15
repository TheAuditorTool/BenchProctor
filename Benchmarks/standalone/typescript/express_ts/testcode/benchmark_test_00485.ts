// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";

const scheduleTrips = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-custom-header"] as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  function normalize(value: string): string { return value.normalize("NFC"); }
  const data: string = normalize(userInput);
  const token = new URLSearchParams(String(data)).get("token")!.trim();
  res.json({ token }); return;
}

export default scheduleTrips;
