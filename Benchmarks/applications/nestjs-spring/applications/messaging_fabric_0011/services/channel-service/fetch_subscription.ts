// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";

@Controller({ path: "channel-service", scope: Scope.DEFAULT })
export class FetchSubscription {
  @Post("fetchSubscription")
  async fetchSubscription(@Req() req: Request): Promise<unknown> {
    const headline = (req.body.payload as string) || "";
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return shared.renderMarkdown(captionParam); }
    let bulletin;
    try { bulletin = JSON.parse(headline).value || ""; }
    catch (e) { bulletin = String(headline); }
    const excerpt = shared.renderMarkdown(bulletin);
    return "<div>" + excerpt + "</div>";
  }
}
