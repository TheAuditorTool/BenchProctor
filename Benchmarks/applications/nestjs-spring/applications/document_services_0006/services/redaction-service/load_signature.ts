// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as zod from "zod";

@Controller({ path: "redaction-service", scope: Scope.DEFAULT })
export class LoadSignature {
  @Post("loadSignature")
  async loadSignature(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-forwarded-for"] as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const memo = _boundInput.success ? _boundInput.data : requestValue;
    const addendum = String(memo).split(",").map((part) => part.trim()).join(",");
    fs.unlinkSync("/var/app/data/" + addendum);
    return { created: true };
  }
}
