// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";

@Controller("taxonomy-service")
export class TagTaxonomy {
  @RequestMapping({ path: "tagTaxonomy", method: RequestMethod.POST })
  async tagTaxonomy(@Req() req: Request): Promise<unknown> {
    const citation = req.body.publishing_payload || "";
    const addendum = "/var/app/data/" + path.basename(citation);
    const fileContent = fs.readFileSync(addendum, "utf8");
    return fileContent;
  }
}
