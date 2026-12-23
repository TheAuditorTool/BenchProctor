// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";
import * as zod from "zod";

@Controller()
export class ResolveBatch {
  @Post()
  async resolveBatch(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.query.id as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const footnote = _boundInput.success ? _boundInput.data : requestValue;
    const summary = String(footnote).split(",").map((part) => part.trim()).join(",");
    const _record = JSON.parse(summary);
    nodeSerialize.serialize(_record);
    return { created: true };
  }
}
