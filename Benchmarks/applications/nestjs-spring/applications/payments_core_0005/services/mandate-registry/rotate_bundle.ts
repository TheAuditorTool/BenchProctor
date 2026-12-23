// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, Res } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";

@Controller("mandate-registry")
export class RotateBundle {
  @RequestMapping({ path: "rotateBundle", method: RequestMethod.POST })
  async rotateBundle(@Req() req: Request, @Res() res: Response): Promise<unknown> {
    const transcript = (req.headers.authorization as string) || "";
    const disbursement = Buffer.from(transcript, "hex").toString();
    fs.createReadStream("/var/app/data/" + disbursement).on("error", () => res.status(404).end()).pipe(res); return;
  }
}
