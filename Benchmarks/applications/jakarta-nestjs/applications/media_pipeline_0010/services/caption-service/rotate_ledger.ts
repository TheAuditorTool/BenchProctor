// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Res, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";

@Controller()
export class RotateLedger {
  @Post()
  async rotateLedger(@Req() req: Request, @Res() res: Response): Promise<unknown> {
    const phrase = process.env.MEDIA_INPUT_0010 || "";
    const rendition = String(phrase).split(",").map((part) => part.trim()).join(",");
    if (!/^(asc|desc|name|created)$/.test(String(rendition))) { throw new BadRequestException({error:"invalid"}); }
    fs.createReadStream("/var/app/data/" + rendition).on("error", () => res.status(404).end()).pipe(res); return;
  }
}
