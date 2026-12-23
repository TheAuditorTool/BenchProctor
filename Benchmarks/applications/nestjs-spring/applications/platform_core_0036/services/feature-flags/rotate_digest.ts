// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as zod from "zod";

@Controller({ path: "feature-flags", scope: Scope.DEFAULT })
export class RotateDigest {
  @Post("rotateDigest")
  async rotateDigest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-forwarded-host"] as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const blurb = _boundInput.success ? _boundInput.data : requestValue;
    if (!/^(asc|desc|name|created)$/.test(String(blurb))) { throw new BadRequestException({error:"invalid"}); }
    fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + blurb);
    return { created: true };
  }
}
