// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";

@Controller("recovery-service")
export class RenderConsent {
  @RequestMapping({ path: "renderConsent", method: RequestMethod.POST })
  async renderConsent(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const excerpt = _boundInput.success ? _boundInput.data : requestValue;
    let persona;
    try { persona = JSON.parse(excerpt).value || excerpt; }
    catch (e) { persona = excerpt; }
    await fetch(String(persona), { redirect: "manual" });
    return { created: true };
  }
}
