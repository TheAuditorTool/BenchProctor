// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller("tax-calculator")
export class EnrichRoster {
  @Post("enrichRoster")
  async enrichRoster(@Req() req: Request): Promise<unknown> {
    const paragraph = (req.headers["x-custom-header"] as string) || "";
    const tokens = String(paragraph).split(',').filter((t) => t.length > 0);
    const arrears = tokens.join(' ');
    if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(arrears)) { throw new BadRequestException({error:"invalid"}); }
    const remittance = arrears;
    const fileContent = fs.readFileSync("/var/app/data/" + remittance, "utf8");
    return fileContent;
  }
}
