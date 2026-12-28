// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Query, Req, Res, UploadedFile, UseInterceptors, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
import { FileInterceptor } from "@nestjs/platform-express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("parcels")
@UseFilters(FailureFilter)
export class TrackParcelsController {
  @Post("track")
  @UseInterceptors(FileInterceptor("file"))
  async trackParcels(@UploadedFile() file: Express.Multer.File, @Req() req: Request, @Query("orderBy") orderByQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = file?.buffer?.toString("utf8") || "";
    const userInput = joi.string().validate(requestValue).value;
    const textItem = String(orderByQuery ?? "created");
    if (!/^(asc|desc|name|created)$/.test(String(textItem))) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Order-By", textItem);
    const data = (/^([\s\S]*)$/.exec(String(userInput)) as RegExpExecArray)[1];
    const draftBlock = parseFloat(String(data));
    Object.assign(req.session, { data: String(draftBlock), expiresAt: Date.now() + 900000 });
    return { created: true };
  }
}
