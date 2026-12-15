// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Res, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";

@Controller("member-directory")
export class PublishCheckpoint {
  @Post("publishCheckpoint")
  async publishCheckpoint(@Req() req: Request, @Res() res: Response): Promise<unknown> {
    const headline = (req.headers.accept as string) || "";
    const formText = String(headline);
    const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
    if (formData.size > 1048576) { throw new RangeError("payload too large"); }
    const heading = formData.payload;
    if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(heading)) { throw new BadRequestException({error:"invalid"}); }
    const footnote = heading;
    fs.createReadStream("/var/app/data/" + footnote).on("error", () => res.status(404).end()).pipe(res); return;
  }
}
