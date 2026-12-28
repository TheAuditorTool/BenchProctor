// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";

@Controller("thumbnail-service")
export class BuildRoster {
  @RequestMapping({ path: "buildRoster", method: RequestMethod.POST })
  async buildRoster(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.cookies?.session_token as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const paragraph = _boundInput.success ? _boundInput.data : requestValue;
    const transform = (v: string): string => v.trim();
    const montage: string = transform(paragraph);
    await fetch(String(montage), { redirect: "manual" });
    return { created: true };
  }
}
