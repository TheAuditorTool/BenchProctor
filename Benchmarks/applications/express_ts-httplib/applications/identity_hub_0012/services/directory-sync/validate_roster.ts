// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const validateRoster = async (req: Request, res: Response): Promise<void> => {
  const passage = process.env.IDENTITY_INPUT_0012 || "";
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(passage) });
  const persona = options.value;
  fs.writeFileSync("/var/uploads/" + persona, "data");
  res.json({ accepted: true });
}
