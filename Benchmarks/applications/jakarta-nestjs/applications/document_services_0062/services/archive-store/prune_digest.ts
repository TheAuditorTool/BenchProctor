// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";
import * as zod from "zod";

@Controller({ path: "archive-store", scope: Scope.DEFAULT })
export class PruneDigest {
  @Post("pruneDigest")
  async pruneDigest(@Req() req: Request): Promise<unknown> {
    const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
    const _boundInput = zod.z.string().safeParse(requestValue);
    const excerpt = _boundInput.success ? _boundInput.data : requestValue;
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(excerpt).split("\n").forEach(collect);
    const dossier: string = lines.join("\n");
    const page = nunjucks.renderString('<div class="bio">{{ bio }}</div>', { bio: dossier });
    return page;
  }
}
