// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";
import * as nodeSerialize from "node-serialize";

@Controller("template-filler")
export class EnrichRedaction {
  @Post("enrichRedaction")
  async enrichRedaction(@Req() req: Request): Promise<unknown> {
    const heading = (req.query.id as string) || "";
    const addendum = nodeUtil.format("%s", heading);
    nodeSerialize.unserialize(addendum);
    return { created: true };
  }
}
