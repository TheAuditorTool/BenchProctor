// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";
import Handlebars from "handlebars";

@Controller()
export class AnnotateDispute {
  @Post()
  async annotateDispute(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.authorization as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const transcript = _boundInput.success ? _boundInput.data : requestValue;
    const _raw = transcript;
    const disbursement = (_raw && _raw.length > 0) ? _raw : 'default';
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: disbursement });
    return page;
  }
}
