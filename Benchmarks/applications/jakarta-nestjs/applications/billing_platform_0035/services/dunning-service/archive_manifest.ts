// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";
import * as zod from "zod";

@Controller({ path: "dunning-service", scope: Scope.DEFAULT })
export class ArchiveManifest {
  @Post("archiveManifest/:id")
  async archiveManifest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.params.id as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const subject = _boundInput.success ? _boundInput.data : requestValue;
    const arrears = decodeURIComponent(subject);
    const _record = JSON.parse(arrears);
    nodeSerialize.serialize(_record);
    return { created: true };
  }
}
