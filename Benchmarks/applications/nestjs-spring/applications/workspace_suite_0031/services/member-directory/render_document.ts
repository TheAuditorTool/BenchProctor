// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";

@Controller("member-directory")
export class RenderDocument {
  @RequestMapping({ path: "renderDocument", method: RequestMethod.POST })
  async renderDocument(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.query.id as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const caption = _boundInput.success ? _boundInput.data : requestValue;
    const _input = String(caption);
    let synopsis;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': synopsis = _input.normalize('NFC'); break;
      default: synopsis = _input; break;
    }
    await fetch(String(synopsis), { redirect: "manual" });
    return { created: true };
  }
}
