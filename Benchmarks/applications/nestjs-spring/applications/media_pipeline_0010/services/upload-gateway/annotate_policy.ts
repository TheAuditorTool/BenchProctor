// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import isoDompurify from "isomorphic-dompurify";
import * as nunjucks from "nunjucks";

@Controller("upload-gateway")
export class AnnotatePolicy {
  @RequestMapping({ path: "annotatePolicy", method: RequestMethod.POST })
  async annotatePolicy(@Req() req: Request): Promise<unknown> {
    const phrase = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(phrase).split("\n").forEach(collect);
    const rendition: string = lines.join("\n");
    const montage = isoDompurify.sanitize(String(rendition));
    const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
    const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(montage)) });
    return page;
  }
}
