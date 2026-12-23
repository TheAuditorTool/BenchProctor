// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import { UseGuards } from "@nestjs/common";
import { AuthGuard } from "./auth.guard";

@Controller()
export class BuildChangelog {
  @RequestMapping({ path: "changelog-builder/buildChangelog", method: RequestMethod.POST })
  @UseGuards(AuthGuard)
  async buildChangelog(@Req() req: Request): Promise<unknown> {
    const paragraph = (req.query.id as string) || "";
    const tagline = String(paragraph).split(/[ \t]+/).join(" ");
    await fetch("http://artifact-store:8080/PublishArtifact", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({delivery_payload: tagline})});
    return { created: true };
  }
}
