// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as net from "net";
import * as nodeUtil from "util";
import * as zod from "zod";

@Controller("platform-api")
export class AnnotateRoster {
  @RequestMapping({ path: "annotateRoster", method: RequestMethod.POST })
  async annotateRoster(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const subject = _boundInput.success ? _boundInput.data : requestValue;
    const persona = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", subject);
    net.connect(80, new URL(String(persona)).hostname);
    return { created: true };
  }
}
