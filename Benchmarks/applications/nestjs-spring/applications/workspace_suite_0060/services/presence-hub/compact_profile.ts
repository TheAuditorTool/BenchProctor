// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";

@Controller({ path: "presence-hub", scope: Scope.DEFAULT })
export class CompactProfile {
  @Post("compactProfile")
  async compactProfile(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.referer as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const remark = _boundInput.success ? _boundInput.data : requestValue;
    (globalThis as any).currentInput = remark;
    const readCurrentInput = (): string => String((globalThis as any).currentInput ?? "");
    const headline: string = readCurrentInput();
    const caption = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(headline));
    await fetch(String(caption), { redirect: "manual" });
    return { created: true };
  }
}
