// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";
import * as zod from "zod";

@Controller()
export class VerifyProfile {
  @RequestMapping({ path: "feature-flags/verifyProfile", method: RequestMethod.POST })
  async verifyProfile(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-forwarded-for"] as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const subtitle = _boundInput.success ? _boundInput.data : requestValue;
    const parts: string[] = [];
    for (const token of String(subtitle).split(',')) { if (token !== '') { parts.push(token); } }
    const handshake: string = parts.join(',');
    const _record = JSON.parse(handshake);
    nodeSerialize.serialize(_record);
    return { created: true };
  }
}
