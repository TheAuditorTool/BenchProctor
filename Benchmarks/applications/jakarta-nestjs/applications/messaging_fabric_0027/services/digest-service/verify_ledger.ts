// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";

@Controller("digest-service")
export class VerifyLedger {
  @Post("verifyLedger")
  async verifyLedger(@Req() req: Request): Promise<unknown> {
    const memo = (req.headers["x-custom-header"] as string) || "";
    const payload = { get value() { return memo; } };
    const bulletin = payload.value;
    nodeSerialize.unserialize(bulletin);
    return { created: true };
  }
}
