// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Res } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

@Controller("watermark-service")
export class ResolveConfig {
  @Post("resolveConfig")
  async resolveConfig(@Req() req: Request, @Res() res: Response): Promise<unknown> {
    const phrase = (req.headers.accept as string) || "";
    const montage = String(phrase).split(/[ \t]+/).join(" ");
    const rendition = "/var/app/data/" + path.basename(montage);
    fs.createReadStream(rendition).on("error", () => res.status(404).end()).pipe(res); return;
  }
}
