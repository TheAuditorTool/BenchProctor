// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller({ path: "alert-router", scope: Scope.DEFAULT })
export class AnnotateAlert {
  @Post("annotateAlert")
  async annotateAlert(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.accept as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const tagline = _boundInput.success ? _boundInput.data : requestValue;
    const transform = (v: string): string => v.trim();
    const gauge: string = transform(tagline);
    childProcess.execFileSync("echo", [gauge]);
    return { created: true };
  }
}
