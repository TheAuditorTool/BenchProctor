// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller()
export class AuditManifest {
  @RequestMapping({ path: "stream-packager/auditManifest", method: RequestMethod.POST })
  async auditManifest(@Req() req: Request): Promise<unknown> {
    const note = (req.query.id as string) || "";
    const [montage] = String(note).split(',');
    fs.copyFileSync("/var/app/data/" + montage, "/var/app/exports/latest-report.txt");
    return { created: true };
  }
}
