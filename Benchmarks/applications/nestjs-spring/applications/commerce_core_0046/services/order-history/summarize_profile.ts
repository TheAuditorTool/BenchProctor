// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller("order-history")
export class SummarizeProfile {
  @RequestMapping({ path: "summarizeProfile", method: RequestMethod.POST })
  async summarizeProfile(@Req() req: Request): Promise<unknown> {
    const transcript = (req.body as string) || "";
    function normalize(value: string): string { return value.normalize("NFC"); }
    const voucher: string = normalize(transcript);
    if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(voucher)) { throw new BadRequestException({error:"invalid"}); }
    const backorder = voucher;
    const fileContent = fs.readFileSync("/var/app/data/" + backorder, "utf8");
    return fileContent;
  }
}
