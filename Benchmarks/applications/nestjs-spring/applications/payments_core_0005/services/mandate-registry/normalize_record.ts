// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";
import * as zod from "zod";

@Controller("mandate-registry")
export class NormalizeRecord {
  @RequestMapping({ path: "normalizeRecord", method: RequestMethod.POST })
  async normalizeRecord(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-forwarded-host"] as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const transcript = _boundInput.success ? _boundInput.data : requestValue;
    const payload = { raw: transcript, get value() { return String(this.raw).normalize("NFC"); } };
    const disbursement = payload.value;
    const remittance = path.resolve("/var/app/data", disbursement);
    if (!remittance.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    fs.renameSync("/var/app/uploads/incoming.part", remittance);
    return { created: true };
  }
}
