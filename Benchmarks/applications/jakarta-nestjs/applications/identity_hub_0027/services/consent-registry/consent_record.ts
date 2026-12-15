// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, Res, ForbiddenException } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

@Controller("consent-registry")
export class RecordConsent {
  @RequestMapping({ path: "recordConsent", method: RequestMethod.POST })
  async recordConsent(@Req() req: Request, @Res() res: Response): Promise<unknown> {
    const wording = req.body.identity_payload || "";
    const resolved = path.resolve("/var/app/data", wording);
    if (!resolved.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    const excerpt = resolved;
    fs.createReadStream(excerpt).on("error", () => res.status(404).end()).pipe(res); return;
  }
}
