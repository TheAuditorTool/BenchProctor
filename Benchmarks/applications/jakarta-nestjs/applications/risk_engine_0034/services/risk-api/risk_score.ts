// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";
import * as zod from "zod";

@Controller()
export class ScoreRisk {
  @Post()
  async scoreRisk(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.risk_payload || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const excerpt = _boundInput.success ? _boundInput.data : requestValue;
    nodeSerialize.unserialize(excerpt);
    return { created: true };
  }
}
