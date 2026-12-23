// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";

@Controller({ path: "artifact-store", scope: Scope.DEFAULT })
export class PublishArtifact {
  @Post("publishArtifact")
  async publishArtifact(@Req() req: Request): Promise<unknown> {
    const caption = (req.query.id as string) || "";
    let subject;
    try { subject = JSON.parse(caption).value || caption; }
    catch (e) { subject = caption; }
    await fetch("http://approval-gate:8080/RequestApproval", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({delivery_payload: subject})});
    return { created: true };
  }
}
