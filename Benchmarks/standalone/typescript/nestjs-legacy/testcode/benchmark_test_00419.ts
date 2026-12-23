// SPDX-License-Identifier: Apache-2.0
import { Controller, Header, Post, Scope, UploadedFile, UseInterceptors } from "@nestjs/common";
import { Response } from "express";
import * as zod from "zod";
import { FileInterceptor } from "@nestjs/platform-express";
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

@Controller({ path: "grants", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class SettleGrantsController {
  @Post("settle")
  @UseInterceptors(FileInterceptor("file"))
  @Header("Content-Type", "text/html")
  async settleGrants(@UploadedFile() file: Express.Multer.File): Promise<unknown> {
    const requestValue = file?.buffer?.toString("utf8") || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const item: string[] = [];
    for (const captionLeaf of String(userInput).split(',')) { if (captionLeaf !== '') { item.push(captionLeaf); } }
    const data: string = item.join(',');
    return String(data).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  }
}
