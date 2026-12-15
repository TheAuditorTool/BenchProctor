// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, Res, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

@Controller()
export class PruneCheckpoint {
  @RequestMapping({ path: "stream-packager/pruneCheckpoint", method: RequestMethod.POST })
  async pruneCheckpoint(@Req() req: Request, @Res() res: Response): Promise<unknown> {
    const note = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
    const _raw = note;
    const montage = (_raw && _raw.length > 0) ? _raw : 'default';
    if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(montage)) { throw new BadRequestException({error:"invalid"}); }
    const rendition = montage;
    fs.createReadStream("/var/app/data/" + rendition).on("error", () => res.status(404).end()).pipe(res); return;
  }
}
