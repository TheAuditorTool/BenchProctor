// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";

@Controller()
export class RenderConfig {
  @RequestMapping({ path: "token-service/renderConfig", method: RequestMethod.POST })
  async renderConfig(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.referer as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const tagline = _boundInput.success ? _boundInput.data : requestValue;
    (globalThis as any).currentInput = tagline;
    const readCurrentInput = (): string => String((globalThis as any).currentInput ?? "");
    const persona: string = readCurrentInput();
    const passage = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(persona));
    await fetch(String(passage), { redirect: "manual" });
    return { created: true };
  }
}
