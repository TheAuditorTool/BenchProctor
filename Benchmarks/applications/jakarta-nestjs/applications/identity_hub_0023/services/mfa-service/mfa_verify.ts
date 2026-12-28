// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";

@Controller()
export class VerifyMfa {
  @Post()
  async verifyMfa(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.identity_payload || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const caption = _boundInput.success ? _boundInput.data : requestValue;
    await fetch(String(caption), { redirect: "manual" });
    return { created: true };
  }
}
