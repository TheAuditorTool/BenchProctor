// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Res, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";

@Controller("audit-log")
export class MergeReceipt {
  @Post("mergeReceipt")
  async mergeReceipt(@Req() req: Request, @Res() res: Response): Promise<unknown> {
    const subtitle = (req.headers.accept as string) || "";
    const options = Object.assign({ value: "", mode: "plain" }, { value: String(subtitle) });
    const handshake = options.value;
    if (!/^(asc|desc|name|created)$/.test(String(handshake))) { throw new BadRequestException({error:"invalid"}); }
    fs.createReadStream("/var/app/data/" + handshake).on("error", () => res.status(404).end()).pipe(res); return;
  }
}
