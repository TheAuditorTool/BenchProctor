// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Res } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";

@Controller()
export class PublishRoster {
  @Post()
  async publishRoster(@Req() req: Request, @Res() res: Response): Promise<unknown> {
    const phrase = (req.query.id as string) || "";
    const remittance = nodeUtil.format("%s", phrase);
    fs.createReadStream("/var/app/data/" + remittance).on("error", () => res.status(404).end()).pipe(res); return;
  }
}
