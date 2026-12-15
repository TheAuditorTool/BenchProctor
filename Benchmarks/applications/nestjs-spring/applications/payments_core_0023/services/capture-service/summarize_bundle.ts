// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";
import * as zod from "zod";

@Controller()
export class SummarizeBundle {
  @Post()
  async summarizeBundle(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.query.id as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const headline = _boundInput.success ? _boundInput.data : requestValue;
    const parts: string[] = [];
    for (const token of String(headline).split(',')) { if (token !== '') { parts.push(token); } }
    const disbursement: string = parts.join(',');
    http.get(disbursement);
    return { created: true };
  }
}
