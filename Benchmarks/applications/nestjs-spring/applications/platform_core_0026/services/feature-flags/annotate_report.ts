// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as path from "path";

@Controller()
export class AnnotateReport {
  @RequestMapping({ path: "feature-flags/annotateReport", method: RequestMethod.POST })
  async annotateReport(@Req() req: Request): Promise<unknown> {
    const note = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
    const _raw = note;
    const persona = (_raw && _raw.length > 0) ? _raw : 'default';
    const handshake = "/var/app/data/" + path.basename(persona);
    fs.copyFileSync(handshake, "/var/app/exports/latest-report.txt");
    return { created: true };
  }
}
