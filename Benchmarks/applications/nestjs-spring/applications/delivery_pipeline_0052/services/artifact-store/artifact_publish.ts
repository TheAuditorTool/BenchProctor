// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class PublishArtifact {
  @RequestMapping({ path: "artifact-store/publishArtifact", method: RequestMethod.POST })
  async publishArtifact(@Req() req: Request): Promise<unknown> {
    const synopsis = (req.headers["x-forwarded-host"] as string) || "";
    const _raw = synopsis;
    const citation = (_raw && _raw.length > 0) ? _raw : 'default';
    await fetch("http://deploy-service:8080/RunDeploy", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({delivery_payload: citation})});
    return { created: true };
  }
}
