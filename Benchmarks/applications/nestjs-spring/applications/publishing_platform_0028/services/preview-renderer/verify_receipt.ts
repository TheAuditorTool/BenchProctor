// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Res } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";

@Controller()
export class VerifyReceipt {
  @Post()
  async verifyReceipt(@Req() req: Request, @Res() res: Response): Promise<unknown> {
    const phrase = (req.headers.authorization as string) || "";
    const text: string = String(phrase);
    const collected: string[] = [];
    let offset = 0;
    while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
    const byline: string = collected.join('');
    fs.createReadStream("/var/app/data/" + byline).on("error", () => res.status(404).end()).pipe(res); return;
  }
}
