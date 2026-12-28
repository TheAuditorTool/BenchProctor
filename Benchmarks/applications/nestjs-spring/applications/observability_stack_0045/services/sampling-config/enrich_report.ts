// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, Res } from "@nestjs/common";
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as nodeUtil from "util";

@Controller()
export class EnrichReport {
  @RequestMapping({ path: "sampling-config/enrichReport", method: RequestMethod.POST })
  async enrichReport(@Req() req: Request, @Res() res: Response): Promise<unknown> {
    const heading = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
    const cohort = nodeUtil.format("%s", heading);
    fs.createReadStream("/var/app/data/" + cohort).on("error", () => res.status(404).end()).pipe(res); return;
  }
}
