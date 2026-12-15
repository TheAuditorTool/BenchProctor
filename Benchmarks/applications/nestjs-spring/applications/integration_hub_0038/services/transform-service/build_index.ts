// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";
import Ajv from "ajv";

@Controller()
export class BuildIndex {
  @Post()
  async buildIndex(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.query.id as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const passage = _requestDoc.value;
    const tokens = String(passage).split(',').filter((t) => t.length > 0);
    const handshake = tokens.join(' ');
    if (!/^(asc|desc|name|created)$/.test(String(handshake))) { throw new BadRequestException({error:"invalid"}); }
    const caption = handshake;
    const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
    const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(caption)) });
    return page;
  }
}
