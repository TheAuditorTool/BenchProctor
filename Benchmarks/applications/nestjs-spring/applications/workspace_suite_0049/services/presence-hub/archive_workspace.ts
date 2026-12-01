// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";

@Controller("presence-hub")
export class ArchiveWorkspace {
  @Post("archiveWorkspace")
  async archiveWorkspace(@Req() req: Request): Promise<unknown> {
    const synopsis = (req.headers["x-custom-header"] as string) || "";
    const transcript = `${synopsis}`;
    const footnote = isoDompurify.sanitize(marked.parse(transcript) as string);
    return "<div>" + footnote + "</div>";
  }
}
