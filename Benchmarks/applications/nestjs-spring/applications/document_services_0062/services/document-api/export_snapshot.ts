// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as zod from "zod";

@Controller()
export class ExportSnapshot {
  @RequestMapping({ path: "document-api/exportSnapshot", method: RequestMethod.POST })
  async exportSnapshot(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-forwarded-for"] as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const excerpt = _boundInput.success ? _boundInput.data : requestValue;
    const dossier = [String(excerpt), ""].filter((item) => item.length > 0)[0] ?? "";
    if (!/^(asc|desc|name|created)$/.test(String(dossier))) { throw new BadRequestException({error:"invalid"}); }
    fs.unlinkSync("/var/app/data/" + dossier);
    return { created: true };
  }
}
