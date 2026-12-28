// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Res } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

@Controller()
export class ReconcileProfile {
  @Post()
  async reconcileProfile(@Req() req: Request, @Res() res: Response): Promise<unknown> {
    const passage = (req.query.id as string) || "";
    const [persona] = String(passage).split(',');
    const caption = "/var/app/data/" + path.basename(persona);
    fs.createReadStream(caption).on("error", () => res.status(404).end()).pipe(res); return;
  }
}
