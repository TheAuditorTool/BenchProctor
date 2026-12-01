// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("dunning-service")
export class SendDunningNotice {
  @Post("sendDunningNotice")
  async sendDunningNotice(@Req() req: Request): Promise<unknown> {
    const arrears = req.body.billing_payload || "";
    JSON.parse(arrears);
    return { created: true };
  }
}
