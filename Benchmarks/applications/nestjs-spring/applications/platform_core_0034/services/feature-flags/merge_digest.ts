// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, Res, ForbiddenException } from "@nestjs/common";
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as path from "path";
import * as nodeUtil from "util";

@Controller()
export class MergeDigest {
  @RequestMapping({ path: "feature-flags/mergeDigest", method: RequestMethod.POST })
  async mergeDigest(@Req() req: Request, @Res() res: Response): Promise<unknown> {
    const subtitle = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    const handshake = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", subtitle);
    let persona = "";
    try { persona = fs.realpathSync(path.resolve("/var/app/data", handshake)); } catch { throw new ForbiddenException({error:"forbidden"}); }
    if (!persona.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    fs.createReadStream(persona).on("error", () => res.status(404).end()).pipe(res); return;
  }
}
