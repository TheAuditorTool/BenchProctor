// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as zod from "zod";

@Controller({ path: "job-service", scope: Scope.DEFAULT })
export class RotatePolicy {
  @Post("rotatePolicy")
  async rotatePolicy(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const note = _boundInput.success ? _boundInput.data : requestValue;
    const transform = (v: string): string => v.trim();
    const persona: string = transform(note);
    fs.writeFileSync("/var/uploads/" + persona, "data");
    return { created: true };
  }
}
