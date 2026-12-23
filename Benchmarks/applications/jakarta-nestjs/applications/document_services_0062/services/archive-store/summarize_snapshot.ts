// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as joi from "joi";
import axios from "axios";

@Controller({ path: "archive-store", scope: Scope.DEFAULT })
export class SummarizeSnapshot {
  @Post("summarizeSnapshot")
  async summarizeSnapshot(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.multipart_field as string) || "";
    const excerpt = joi.string().validate(requestValue).value;
    const formText = String(excerpt);
    const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
    if (formData.size > 1048576) { throw new RangeError("payload too large"); }
    const dossier = formData.payload;
    const addendum = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(dossier));
    await axios.post(String(addendum), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
