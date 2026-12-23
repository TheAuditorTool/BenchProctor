// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class TagTaxonomy {
  @RequestMapping({ path: "taxonomy-service/tagTaxonomy", method: RequestMethod.POST })
  async tagTaxonomy(@Req() req: Request): Promise<unknown> {
    const note = (req.query.id as string) || "";
    const byline = String(note).split(/[ \t]+/).join(" ");
    await fetch("http://preview-renderer:8080/RenderPreview", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({publishing_payload: byline})});
    return { created: true };
  }
}
