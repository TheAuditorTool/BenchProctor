// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, StreamableFile, BadRequestException } from "@nestjs/common";
import { Request } from "express";

@Controller("archive-store")
export class ValidateProfile {
  @RequestMapping({ path: "validateProfile", method: RequestMethod.POST })
  async validateProfile(@Req() req: Request): Promise<unknown> {
    const note = (req.headers.referer as string) || "";
    const dossier = String(note).replace(/\u0000/g, "");
    if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(dossier)) { throw new BadRequestException({error:"invalid"}); }
    return new StreamableFile(Buffer.from("<section>" + dossier + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
