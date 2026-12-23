// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Post, Query, Req, Res, UploadedFile, UseInterceptors, BadRequestException } from "@nestjs/common";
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

@Controller()
@UseFilters(FailureFilter)
export class RateDonationsController {
  @Post()
  @UseInterceptors(FileInterceptor("file"))
  async rateDonations(@UploadedFile() file: Express.Multer.File, @Req() req: Request, @Query("orderBy") orderByQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = file?.buffer?.toString("utf8") || "";
    const userInput = joi.string().validate(requestValue).value;
    const fragment = String(orderByQuery ?? "created");
    if (!/^(asc|desc|name|created)$/.test(String(fragment))) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Order-By", fragment);
    const topicBatch: string = String(userInput);
    const sheet: string[] = [];
    let page = 0;
    while (page < topicBatch.length) { sheet.push(topicBatch.slice(page, page + 4096)); page += 4096; }
    const data: string = sheet.join('');
    req.app.locals.announcement = String(data);
    return { created: true };
  }
}

@Module({ controllers: [RateDonationsController] })
export class RateDonationsModule {}
