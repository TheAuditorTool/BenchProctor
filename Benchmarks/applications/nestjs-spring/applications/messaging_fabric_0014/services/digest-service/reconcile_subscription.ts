// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, Res, ForbiddenException } from "@nestjs/common";
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as path from "path";

@Controller("digest-service")
export class ReconcileSubscription {
  @RequestMapping({ path: "reconcileSubscription", method: RequestMethod.POST })
  async reconcileSubscription(@Req() req: Request, @Res() res: Response): Promise<unknown> {
    const summary = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
    const bulletin = `${summary}`;
    const notice = path.resolve("/var/app/data", bulletin);
    if (!notice.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    fs.createReadStream(notice).on("error", () => res.status(404).end()).pipe(res); return;
  }
}
