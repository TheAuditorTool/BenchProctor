// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, StreamableFile, BadRequestException } from "@nestjs/common";
import { Request } from "express";

@Controller("dunning-service")
export class SendDunningNotice {
  @Post("sendDunningNotice")
  async sendDunningNotice(@Req() req: Request): Promise<unknown> {
    const dunning = req.body.billing_payload || "";
    if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(dunning)) { throw new BadRequestException({error:"invalid"}); }
    const remittance = dunning;
    return new StreamableFile(Buffer.from("<section>" + remittance + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
