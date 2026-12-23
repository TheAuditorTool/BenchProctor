// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as zod from "zod";

@Controller("bounce-handler")
export class RecordBounce {
  @Post("recordBounce")
  async recordBounce(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.messaging_payload || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const wording = _boundInput.success ? _boundInput.data : requestValue;
    const subject = isoDompurify.sanitize(String(wording));
    return "<div>" + subject + "</div>";
  }
}
