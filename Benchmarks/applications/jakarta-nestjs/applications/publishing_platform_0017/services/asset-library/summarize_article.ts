// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";
import * as zod from "zod";

@Controller()
export class SummarizeArticle {
  @Post(":id")
  async summarizeArticle(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.params.id as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const summary = _boundInput.success ? _boundInput.data : requestValue;
    const parts: string[] = [];
    for (const token of String(summary).split(',')) { if (token !== '') { parts.push(token); } }
    const addendum: string = parts.join(',');
    const _record = JSON.parse(addendum);
    nodeSerialize.serialize(_record);
    return { created: true };
  }
}
