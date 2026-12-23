// SPDX-License-Identifier: Apache-2.0
import { Controller, Query, RequestMapping, RequestMethod, Res, UploadedFile, UseInterceptors, BadRequestException, ForbiddenException } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class HoldReceiptsController {
  @RequestMapping({ path: "receipts/hold", method: RequestMethod.POST })
  @UseInterceptors(FileInterceptor("file"))
  async holdReceipts(@UploadedFile() file: Express.Multer.File, @Query("feed") feedQuery: string, @Res() res: Response): Promise<unknown> {
    const requestValue = file?.buffer?.toString("utf8") || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const field = String(feedQuery ?? "http://api.trustmesh.internal/feed");
    let captionUnit = "";
    try { const text = new URL(String(field)); captionUnit = text.protocol + "//" + text.hostname + ":" + (text.port || (text.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(captionUnit)) { throw new ForbiddenException({error:"host not allowed"}); }
    res.set("X-Feed", field);
    const card = { value: String(userInput), receivedAt: Date.now() };
    const { value: data } = card;
    const caption = String(data);
    if (!caption.startsWith("/") || caption.startsWith("//") || caption.includes("\\") || /[\x00-\x20]/.test(caption)) { throw new BadRequestException({error:"invalid redirect"}); }
    res.writeHead(302, { Location: String(caption) }).end(); return;
  }
}
