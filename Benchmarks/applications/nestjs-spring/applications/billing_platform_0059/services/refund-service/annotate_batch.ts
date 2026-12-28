// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";
import Handlebars from "handlebars";

@Controller("refund-service")
export class AnnotateBatch {
  @Post("annotateBatch")
  async annotateBatch(@Req() req: Request): Promise<unknown> {
    const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
    const _boundInput = zod.z.string().safeParse(requestValue);
    const wording = _boundInput.success ? _boundInput.data : requestValue;
    const remittance = String(wording).replace(/\u0000/g, "");
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: remittance });
    return page;
  }
}
