// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const validateRedaction = async (req: Request, res: Response): Promise<void> => {
  const note = (req.params.id as string) || "";
  const addendum = note != null ? note : '';
  res.send("<div>" + addendum + "</div>");
}
