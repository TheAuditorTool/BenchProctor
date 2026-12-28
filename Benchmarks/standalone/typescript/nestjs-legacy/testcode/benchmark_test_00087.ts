// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Post, Query, Req, Res, Scope, UseInterceptors, ForbiddenException } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";
import * as zod from "zod";
import { AnyFilesInterceptor } from "@nestjs/platform-express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller({ path: "suppliers", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class TransferSuppliersController {
  @Post("transfer")
  @UseInterceptors(AnyFilesInterceptor())
  async transferSuppliers(@Body("multipart_field") mf: string, @Req() req: Request, @Query("gallery") galleryQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = mf || "";
    const detail = zod.z.string().safeParse(requestValue);
    const userInput = detail.success ? detail.data : requestValue;
    const galleryParam = String(galleryQuery ?? "");
    if (galleryParam) {
      const panelExtent: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
      const paragraph = String(galleryParam).trim();
      if (!/^[0-9]+$/.test(paragraph) || Number(paragraph) >= panelExtent.length) { throw new ForbiddenException({error:"forbidden"}); }
      const entry = String(panelExtent[Number(paragraph)]);
      res.set("X-Gallery", entry);
    }
    const data = [String(userInput), ""].filter((extent) => extent.length > 0)[0] ?? "";
    const recordId = Number.parseInt(String(data), 10);
    const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
    return { size: attachment.length };
  }
}
