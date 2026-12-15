// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, StreamableFile, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";

@Controller()
export class AuditConfig {
  @RequestMapping({ path: "address-validator/auditConfig", method: RequestMethod.POST })
  async auditConfig(@Req() req: Request): Promise<unknown> {
    const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const tagline = _boundInput.success ? _boundInput.data : requestValue;
    function normalize(value: string): string { return value.normalize("NFC"); }
    const parcel: string = normalize(tagline);
    if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(parcel)) { throw new BadRequestException({error:"invalid"}); }
    const consignment = parcel;
    return new StreamableFile(Buffer.from("<section>" + consignment + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
