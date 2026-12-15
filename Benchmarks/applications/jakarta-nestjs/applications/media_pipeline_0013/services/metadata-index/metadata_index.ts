// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller()
export class IndexMetadata {
  @RequestMapping({ path: "metadata-index/indexMetadata", method: RequestMethod.POST })
  async indexMetadata(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.media_payload || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const note = _boundInput.success ? _boundInput.data : requestValue;
    childProcess.execFileSync("echo", [note]);
    return { created: true };
  }
}
