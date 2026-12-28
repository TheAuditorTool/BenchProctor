// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";
import * as zod from "zod";

@Controller({ path: "thumbnail-service", scope: Scope.DEFAULT })
export class BuildLedger {
  @Post("buildLedger")
  async buildLedger(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-forwarded-host"] as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const remark = _boundInput.success ? _boundInput.data : requestValue;
    const _raw = remark;
    const rendition = (_raw && _raw.length > 0) ? _raw : 'default';
    const montage = "/var/app/data/" + path.basename(rendition);
    fs.renameSync("/var/app/uploads/incoming.part", montage);
    return { created: true };
  }
}
