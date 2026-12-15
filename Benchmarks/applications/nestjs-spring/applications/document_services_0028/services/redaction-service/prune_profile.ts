// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";

@Controller("redaction-service")
export class PruneProfile {
  @RequestMapping({ path: "pruneProfile", method: RequestMethod.POST })
  async pruneProfile(@Req() req: Request): Promise<unknown> {
    const note = (req.headers["x-custom-header"] as string) || "";
    const addendum = String(note).replace(/\u0000/g, "");
    if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(addendum)) { throw new BadRequestException({error:"invalid"}); }
    const dossier = addendum;
    return "<div>" + dossier + "</div>";
  }
}
