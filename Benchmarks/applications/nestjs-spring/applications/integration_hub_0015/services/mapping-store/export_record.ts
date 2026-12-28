// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as nodeUtil from "util";
import * as zod from "zod";

@Controller()
export class ExportRecord {
  @RequestMapping({ path: "mapping-store/exportRecord", method: RequestMethod.POST })
  async exportRecord(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.accept as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const note = _boundInput.success ? _boundInput.data : requestValue;
    const handshake = nodeUtil.format("%s", note);
    childProcess.spawnSync("sh", { input: "ls -l " + handshake, encoding: "utf8" });
    return { created: true };
  }
}
