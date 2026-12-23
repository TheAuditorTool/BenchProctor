// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller()
export class EnrichManifest {
  @RequestMapping({ path: "document-api/enrichManifest", method: RequestMethod.POST })
  async enrichManifest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["user-agent"] as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const excerpt = _boundInput.success ? _boundInput.data : requestValue;
    const dossier = excerpt != null ? excerpt : '';
    childProcess.execFileSync("echo", [dossier]);
    return { created: true };
  }
}
