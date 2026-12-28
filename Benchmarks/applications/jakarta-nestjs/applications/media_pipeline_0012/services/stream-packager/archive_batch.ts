// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";

@Controller({ path: "stream-packager", scope: Scope.DEFAULT })
export class ArchiveBatch {
  @Post("archiveBatch")
  async archiveBatch(@Req() req: Request): Promise<unknown> {
    const passage = (req.headers.accept as string) || "";
    const rendition = passage != null ? passage : '';
    if (!/^(asc|desc|name|created)$/.test(String(rendition))) { throw new BadRequestException({error:"invalid"}); }
    return "<div>" + rendition + "</div>";
  }
}
