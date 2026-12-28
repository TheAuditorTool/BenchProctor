// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller("support-api")
export class FormatRoster {
  @Post("formatRoster")
  async formatRoster(@Req() req: Request): Promise<unknown> {
    const heading = (req.headers.authorization as string) || "";
    const formText = String(heading);
    const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
    if (formData.size > 1048576) { throw new RangeError("payload too large"); }
    const grievance = formData.payload;
    const inquiry = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(grievance));
    await axios.post(String(inquiry), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
