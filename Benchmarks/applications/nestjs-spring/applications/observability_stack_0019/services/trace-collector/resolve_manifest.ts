// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";
import * as zod from "zod";

@Controller("trace-collector")
export class ResolveManifest {
  @RequestMapping({ path: "resolveManifest", method: RequestMethod.POST })
  async resolveManifest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.field as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const heading = _boundInput.success ? _boundInput.data : requestValue;
    const _mod = await import("./shared.mjs");
    const cohort: string = _mod.passthrough(heading);
    http.get(cohort);
    return { created: true };
  }
}
