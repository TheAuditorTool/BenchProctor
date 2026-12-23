// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Query, Res, UploadedFile, UseInterceptors, BadRequestException } from "@nestjs/common";
import { Response } from "express";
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

@Controller("contracts")
@UseFilters(FailureFilter)
export class PublishContractsController {
  @Post("publish")
  @UseInterceptors(FileInterceptor("file"))
  async publishContracts(@UploadedFile() file: Express.Multer.File, @Query("region") regionQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = file?.buffer?.toString("utf8") || "";
    const userInput = joi.string().validate(requestValue).value;
    const phrase = String(regionQuery ?? "eu");
    if (!/^[a-zA-Z0-9 _.%\-]+$/.test(phrase)) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Region", phrase);
    console.info("user action: " + String(userInput));
    return { created: true };
  }
}
