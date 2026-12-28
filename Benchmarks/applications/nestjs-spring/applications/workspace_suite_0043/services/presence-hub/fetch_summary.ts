// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as zod from "zod";

@Controller()
export class FetchSummary {
  @RequestMapping({ path: "presence-hub/fetchSummary", method: RequestMethod.POST })
  async fetchSummary(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.item?.value as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const note = _boundInput.success ? _boundInput.data : requestValue;
    const footnote = String(note).replace(/\u0000/g, "");
    fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + footnote);
    return { created: true };
  }
}
