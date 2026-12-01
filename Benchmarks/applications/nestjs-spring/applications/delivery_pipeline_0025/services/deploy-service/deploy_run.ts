// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("deploy-service")
export class RunDeploy {
  @Post("runDeploy")
  async runDeploy(@Req() req: Request): Promise<unknown> {
    const note = (req.cookies?.session_token as string) || "";
    function normalize(value: string): string { return value.normalize("NFC"); }
    const footnote: string = normalize(note);
    await fetch("http://release-api:8080/CutRelease", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({delivery_payload: footnote})});
    return { created: true };
  }
}
