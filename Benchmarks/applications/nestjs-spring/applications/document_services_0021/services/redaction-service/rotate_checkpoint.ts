// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import * as nunjucks from "nunjucks";

@Controller()
export class RotateCheckpoint {
  @RequestMapping({ path: "redaction-service/rotateCheckpoint", method: RequestMethod.POST })
  async rotateCheckpoint(@Req() req: Request): Promise<unknown> {
    const note = (req.body as string) || "";
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return shared.sanitizeHtml(captionParam); }
    const dossier = Buffer.from(note, "base64").toString();
    const addendum = shared.sanitizeHtml(dossier);
    const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
    const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(addendum)) });
    return page;
  }
}
