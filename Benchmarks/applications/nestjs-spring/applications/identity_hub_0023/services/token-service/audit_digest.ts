// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as zod from "zod";

@Controller({ path: "token-service", scope: Scope.DEFAULT })
export class AuditDigest {
  @Post("auditDigest")
  async auditDigest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-forwarded-for"] as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const subtitle = _boundInput.success ? _boundInput.data : requestValue;
    const formText = String(subtitle);
    const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
    if (formData.size > 1048576) { throw new RangeError("payload too large"); }
    const persona = formData.payload;
    if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(persona)) { throw new BadRequestException({error:"invalid"}); }
    fs.unlinkSync("/var/app/data/" + persona);
    return { created: true };
  }
}
