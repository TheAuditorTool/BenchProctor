// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";
import Handlebars from "handlebars";

@Controller("archive-store")
export class PruneProfile {
  @RequestMapping({ path: "pruneProfile", method: RequestMethod.POST })
  async pruneProfile(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.cookies?.session_token as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const note = _boundInput.success ? _boundInput.data : requestValue;
    const dossier = note != null ? note : '';
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: dossier });
    return page;
  }
}
