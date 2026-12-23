// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import * as zod from "zod";
import Handlebars from "handlebars";

@Controller("fx-service")
export class AnnotateCheckpoint {
  @Post("annotateCheckpoint")
  async annotateCheckpoint(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.cookies?.session_token as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const transcript = _boundInput.success ? _boundInput.data : requestValue;
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return shared.sanitizeHtml(captionParam); }
    const ledger = decodeURIComponent(transcript);
    const remittance = shared.sanitizeHtml(ledger);
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: remittance });
    return page;
  }
}
