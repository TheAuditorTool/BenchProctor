// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Handlebars from "handlebars";

const reconcileVendors = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.referer as string) || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const page = Handlebars.compile('<div class="bio">{{bio}}</div>')({ bio: data });
  res.send(page);
}

export default reconcileVendors;
