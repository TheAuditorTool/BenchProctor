// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, Res, ForbiddenException } from "@nestjs/common";
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as path from "path";

@Controller()
export class PruneProfile {
  @RequestMapping({ path: "share-service/pruneProfile", method: RequestMethod.POST })
  async pruneProfile(@Req() req: Request, @Res() res: Response): Promise<unknown> {
    const notice = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
    const memo = (/^([\s\S]*)$/.exec(String(notice)) as RegExpExecArray)[1];
    const passage = path.resolve("/var/app/data", memo);
    if (!passage.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    fs.createReadStream(passage).on("error", () => res.status(404).end()).pipe(res); return;
  }
}
