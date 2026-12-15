// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";
import * as zod from "zod";

@Controller("job-service")
export class ValidateBatch {
  @Post("validateBatch")
  async validateBatch(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.variables?.input as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const blurb = _boundInput.success ? _boundInput.data : requestValue;
    const parts: string[] = [];
    for (const token of String(blurb).split(',')) { if (token !== '') { parts.push(token); } }
    const handshake: string = parts.join(',');
    http.get(handshake);
    return { created: true };
  }
}
