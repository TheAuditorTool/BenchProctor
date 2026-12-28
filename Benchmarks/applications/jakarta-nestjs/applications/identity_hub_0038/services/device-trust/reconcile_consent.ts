// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller("device-trust")
export class ReconcileConsent {
  @RequestMapping({ path: "reconcileConsent", method: RequestMethod.POST })
  async reconcileConsent(@Req() req: Request): Promise<unknown> {
    const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
    const _boundInput = zod.z.string().safeParse(requestValue);
    const tagline = _boundInput.success ? _boundInput.data : requestValue;
    const parts: string[] = [];
    for (const token of String(tagline).split(',')) { if (token !== '') { parts.push(token); } }
    const persona: string = parts.join(',');
    if (!/^(asc|desc|name|created)$/.test(String(persona))) { throw new BadRequestException({error:"invalid"}); }
    childProcess.exec("echo " + persona, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
