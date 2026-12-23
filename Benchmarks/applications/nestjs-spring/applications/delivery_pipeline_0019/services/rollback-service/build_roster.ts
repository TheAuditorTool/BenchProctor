// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";
import * as zod from "zod";

@Controller("rollback-service")
export class BuildRoster {
  @RequestMapping({ path: "buildRoster", method: RequestMethod.POST })
  async buildRoster(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const memo = _boundInput.success ? _boundInput.data : requestValue;
    const _input = String(memo);
    let subject;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': subject = _input.normalize('NFC'); break;
      default: subject = _input; break;
    }
    http.get(subject);
    return { created: true };
  }
}
