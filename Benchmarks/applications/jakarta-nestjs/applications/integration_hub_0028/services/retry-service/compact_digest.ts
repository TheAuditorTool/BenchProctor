// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";
import * as nodeSerialize from "node-serialize";

@Controller("retry-service")
export class CompactDigest {
  @Post("compactDigest")
  async compactDigest(@Req() req: Request): Promise<unknown> {
    const memo = (req.body?.variables?.input as string) || "";
    const handshake = nodeUtil.format("%s", memo);
    nodeSerialize.unserialize(handshake);
    return { created: true };
  }
}
