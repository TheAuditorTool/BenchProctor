// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";

@Controller()
export class RecordConsent {
  @Post()
  async recordConsent(@Req() req: Request): Promise<unknown> {
    const notice = (req.body as string) || "";
    const persona = nodeUtil.format("%s", notice);
    await fetch("http://mfa-service:8080/VerifyMfa", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({identity_payload: persona})});
    return { created: true };
  }
}
