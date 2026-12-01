// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller("checkout-gateway")
export class EnrichWindow {
  @Post("enrichWindow")
  async enrichWindow(@Req() req: Request): Promise<unknown> {
    const paragraph = (req.headers.authorization as string) || "";
    const capture = (v: string) => (): string => v.trim();
    const readInput = capture(paragraph);
    const backorder: string = readInput();
    if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(backorder)) { throw new BadRequestException({error:"invalid"}); }
    const voucher = backorder;
    fs.writeFileSync("/var/uploads/" + voucher, "data");
    return { created: true };
  }
}
