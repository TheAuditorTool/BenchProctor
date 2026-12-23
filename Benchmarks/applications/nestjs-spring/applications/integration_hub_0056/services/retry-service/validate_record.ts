// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";

@Controller("retry-service")
export class ValidateRecord {
  @Post("validateRecord")
  async validateRecord(@Req() req: Request): Promise<unknown> {
    const blurb = (req.headers["x-forwarded-host"] as string) || "";
    const handshake = `${blurb}`;
    const _record = JSON.parse(handshake);
    nodeSerialize.serialize(_record);
    return { created: true };
  }
}
