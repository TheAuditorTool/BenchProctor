// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";
import Ajv from "ajv";

@Controller({ path: "settlement-service", scope: Scope.DEFAULT })
export class PruneManifest {
  @Post("pruneManifest")
  async pruneManifest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.query.id as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const caption = _requestDoc.value;
    if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(caption)) { throw new BadRequestException({error:"invalid"}); }
    const dunning = caption;
    const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
    const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(dunning)) });
    return page;
  }
}
