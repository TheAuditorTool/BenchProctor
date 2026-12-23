// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";

@Controller("member-directory")
export class PruneThreshold {
  @RequestMapping({ path: "pruneThreshold", method: RequestMethod.POST })
  async pruneThreshold(@Req() req: Request): Promise<unknown> {
    const caption = (req.headers.accept as string) || "";
    const transform = (v: string): string => v.trim();
    const synopsis: string = transform(caption);
    const snippet = synopsis.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
    return "<div>" + snippet + "</div>";
  }
}
