// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";
import Ajv from "ajv";

@Controller()
export class SummarizeIndex {
  @Post()
  async summarizeIndex(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.query.id as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const citation = _requestDoc.value;
    const parts: string[] = [];
    for (const token of String(citation).split(',')) { if (token !== '') { parts.push(token); } }
    const rendition: string = parts.join(',');
    if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(rendition)) { throw new BadRequestException({error:"invalid"}); }
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: rendition });
    return page;
  }
}
