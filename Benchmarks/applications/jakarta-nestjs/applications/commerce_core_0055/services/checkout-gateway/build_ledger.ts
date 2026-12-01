// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";

@Controller("checkout-gateway")
export class BuildLedger {
  @Post("buildLedger")
  async buildLedger(@Req() req: Request): Promise<unknown> {
    const transcript = (req.body as string) || "";
    const transform = (v: string): string => v.trim();
    const backorder: string = transform(transcript);
    nodeSerialize.unserialize(backorder);
    return { created: true };
  }
}
