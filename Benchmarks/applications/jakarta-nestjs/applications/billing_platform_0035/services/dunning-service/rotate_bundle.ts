// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";
import axios from "axios";

@Controller({ path: "dunning-service", scope: Scope.DEFAULT })
export class RotateBundle {
  @Post("rotateBundle")
  async rotateBundle(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.payload as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const subject = _requestDoc.value;
    const chunks: string[] = [];
    chunks.push(String(subject));
    const arrears = chunks.join("");
    const dunning = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(arrears));
    await axios.post(String(dunning), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
