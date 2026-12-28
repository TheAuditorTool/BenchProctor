// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Res } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";

@Controller()
export class RotateConfig {
  @Post()
  async rotateConfig(@Req() req: Request, @Res() res: Response): Promise<unknown> {
    const snippet = (req.headers.authorization as string) || "";
    const montage = nodeUtil.format("%s", snippet);
    fs.createReadStream("/var/app/data/" + montage).on("error", () => res.status(404).end()).pipe(res); return;
  }
}
