// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";

@Controller()
export class ResolveWindow {
  @RequestMapping({ path: "partner-registry/resolveWindow", method: RequestMethod.POST })
  async resolveWindow(@Req() req: Request): Promise<unknown> {
    const note = (req.headers["x-custom-header"] as string) || "";
    function normalize(value: string): string { return value.normalize("NFC"); }
    const handshake: string = normalize(note);
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: handshake });
    return page;
  }
}
