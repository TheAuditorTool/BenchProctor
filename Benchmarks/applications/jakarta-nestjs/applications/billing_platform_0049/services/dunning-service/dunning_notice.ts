// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, StreamableFile, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";

@Controller("dunning-service")
export class SendDunningNotice {
  @RequestMapping({ path: "sendDunningNotice", method: RequestMethod.POST })
  async sendDunningNotice(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.billing_payload || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const arrears = _boundInput.success ? _boundInput.data : requestValue;
    if (!/^(asc|desc|name|created)$/.test(String(arrears))) { throw new BadRequestException({error:"invalid"}); }
    const remittance = arrears;
    return new StreamableFile(Buffer.from("<section>" + remittance + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
