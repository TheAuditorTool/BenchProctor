// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";
import * as nodeUtil from "util";
import * as zod from "zod";

@Controller()
export class ExportManifest {
  @RequestMapping({ path: "registry-service/exportManifest", method: RequestMethod.POST })
  async exportManifest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-forwarded-host"] as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const summary = _boundInput.success ? _boundInput.data : requestValue;
    const handshake = nodeUtil.format("%s", summary);
    const persona = "/var/app/data/" + path.basename(handshake);
    fs.copyFileSync(persona, "/var/app/exports/latest-report.txt");
    return { created: true };
  }
}
